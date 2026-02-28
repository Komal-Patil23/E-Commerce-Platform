
export const recommendProducts = (products,category)=>{
  return products.filter(p=>p.category===category).slice(0,3);
};
