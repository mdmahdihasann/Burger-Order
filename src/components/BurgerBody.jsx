import GetImage from "../utils/GetImage";

const BurgerBody = ({burgerItems}) => {
  return (
    <div className="burger--body">
          {
            burgerItems?.map(item=>(
                <div className="flex flex-col justify-center items-center relative transition-all duration-500 delay-1000 -m-[22%]">
                    <img src={GetImage(item.image)} alt="" className="w-[50%] h-auto" />
                </div>
            ))
          }
        </div>
  )
}

export default BurgerBody