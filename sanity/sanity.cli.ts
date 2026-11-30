import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '131yx63g',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  deployment: {
    appId: '95ccac77738c2420a11f547c',
  },
})
