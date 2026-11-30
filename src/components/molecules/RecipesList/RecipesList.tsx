import RecipeCard from "@/components/atoms/RecipeCard";
import type { RecipeCard as RecipeCardData } from "@/sanity/types";
import { cn } from "@/utils";

interface IRecipesListProps {
  recipes: RecipeCardData[];
  className?: string;
}

const RecipesList = ({ recipes, className }: IRecipesListProps) => {
  return (
    <div className={cn("grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4", className)}>
      {recipes.map((recipe, index) => (
        <RecipeCard key={recipe._id} recipe={recipe} index={index} />
      ))}
    </div>
  );
};
export default RecipesList;
