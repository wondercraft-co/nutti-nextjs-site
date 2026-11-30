import RecipeCard from "@/components/atoms/RecipeCard";
import { Recipe } from "@/utils/sanity";

interface IRecipesListProps {
  recipes: Recipe[];
}

const RecipesList = ({ recipes }: IRecipesListProps) => {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {recipes.map((recipe, index) => (
        <RecipeCard key={recipe._id} recipe={recipe} index={index} />
      ))}
    </div>
  );
};
export default RecipesList;
