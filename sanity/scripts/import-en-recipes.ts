/**
 * Creates the English recipes and English ingredient names from data/recipes-en.json.
 * Re-runnable: English recipe ids are `en-<spanish id>`, written with createOrReplace.
 * Image, video, servings and ingredient references are copied from the Spanish recipe.
 *
 *   pnpm exec sanity exec scripts/import-en-recipes.ts --with-user-token -- staging
 */
import {readFileSync} from 'node:fs'
import {getCliClient} from 'sanity/cli'

type Row = [number: string | null, unit: string | null, metric: string | null]
type EnRecipe = {es: string; slug: string; title: string; intro: string; ingredients: Row[]; steps: string[]}
type Data = {ingredients: Record<string, string>; recipes: EnRecipe[]}

const dataset = process.argv.at(-1)
if (dataset !== 'staging' && dataset !== 'production') {
  throw new Error('Pass the target dataset as the last argument: staging or production')
}

const client = getCliClient({apiVersion: '2025-02-19'}).withConfig({dataset, perspective: 'raw'})
const data: Data = JSON.parse(readFileSync(new URL('../data/recipes-en.json', import.meta.url), 'utf8'))

type EsRecipe = {
  _id: string
  image?: unknown
  videoUrl?: string
  prepTime?: number
  servings?: number
  ingredients?: {_key: string; ingredient?: {_ref: string}}[]
}

const esRecipes = await client.fetch<EsRecipe[]>(
  `*[_id in $ids]{_id, image, videoUrl, prepTime, servings, ingredients[]{_key, ingredient}}`,
  {ids: data.recipes.map((r) => r.es)},
)

const tx = client.transaction()

for (const [id, nameEn] of Object.entries(data.ingredients)) {
  tx.patch(id, (p) => p.set({nameEn}))
}

for (const r of data.recipes) {
  const es = esRecipes.find((d) => d._id === r.es)
  if (!es) throw new Error(`Spanish recipe ${r.es} not found in ${dataset}`)
  const rows = es.ingredients ?? []
  if (rows.length !== r.ingredients.length) {
    throw new Error(`${r.slug}: ${r.ingredients.length} English rows for ${rows.length} Spanish ingredients`)
  }
  tx.createOrReplace({
    _id: `en-${r.es}`,
    _type: 'recipe',
    language: 'en',
    translationOf: {_type: 'reference', _ref: r.es},
    title: r.title,
    slug: {_type: 'slug', current: r.slug},
    intro: r.intro,
    steps: r.steps.length ? r.steps : undefined,
    image: es.image,
    videoUrl: es.videoUrl,
    prepTime: es.prepTime,
    servings: es.servings,
    ingredients: rows.map((row, i) => {
      const [number, unit, metric] = r.ingredients[i]
      return {
        _key: row._key,
        ingredient: row.ingredient,
        ...(number && {number}),
        ...(unit && {unit}),
        ...(metric && {metric}),
      }
    }),
  })
}

const result = await tx.commit({visibility: 'sync'})
console.log(`${dataset}: ${data.recipes.length} English recipes, ${Object.keys(data.ingredients).length} ingredient names (${result.results.length} mutations)`)
