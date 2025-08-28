import { Category } from "../components/eccomerce";

const Categories = () => {
  return (
   <div className=" px-5 md:px-10 lg:px-20 pt-10"> 
     <div className="container pb-10 ">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <Category />
        <Category />
        <Category />
        <Category />
        <Category />
        <Category />
        <Category />
        <Category />
      </div>
    </div>
   </div>
  );
};

export default Categories;
