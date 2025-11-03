
import BurgerHeaderImage from "../assets/Images/1.png";

const BurgerHeader = () => {
  return (
    <div className="burger--header flex flex-col justify-center items-center relative transition-all duration-500 delay-1000 -m-[14%]">
          <img src={BurgerHeaderImage} className="w-[60%] h-auto" />
        </div>
  )
}

export default BurgerHeader