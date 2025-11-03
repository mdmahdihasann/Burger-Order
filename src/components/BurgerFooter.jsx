import BurgerFooterImage from "../assets/Images/8.png";

const BurgerFooter = () => {
  return (
    <div className="burger--footer flex flex-col justify-center items-center relative transition-all duration-500 delay-1000 -m-[20%]">
          <img src={BurgerFooterImage} className="w-[60%] h-auto" />
        </div>
  )
}

export default BurgerFooter