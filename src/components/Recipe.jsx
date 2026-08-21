import { MdDriveFileRenameOutline,MdOutlineDesignServices } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
import { CiCalculator2 } from "react-icons/ci";
import { GoDiff } from "react-icons/go";

import RecipeInfo from "./RecipeInfo";

function Recipe({ recipies }) {
  return (
    <ul>
      {recipies.map(({ name, time, servings, calories, difficulty, image }) => {
        return (
          <li key={name}>
            <img src={image} alt={name} width={300} />
            <RecipeInfo text={name} icon={<MdDriveFileRenameOutline />}/>
            <RecipeInfo text={time} icon={<IoTimeOutline />}/>
            <RecipeInfo text={servings} icon={<MdOutlineDesignServices />}/>
            <RecipeInfo text={calories} icon={<CiCalculator2 />}/>
            <RecipeInfo text={difficulty} icon={<GoDiff />}/>

          </li>
        );
      })}
    </ul>
  );
}

export default Recipe;
