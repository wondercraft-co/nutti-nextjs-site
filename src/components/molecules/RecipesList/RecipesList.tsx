import RecipeCard from "@/components/atoms/RecipeCard";
import { Recipe } from "@/utils/sanity";

interface IRecipesListProps {
  recipes: Recipe[];
}

const RecipesList = ({ recipes }: IRecipesListProps) => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
      {recipes.map((recipe, index) => (
        <RecipeCard key={recipe._id} recipe={recipe} index={index} />
      ))}
    </div>
  );
};
export default RecipesList;
