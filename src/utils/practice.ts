process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const  rollNumber:number=45;
console.log(rollNumber);

const firstName:string="Senthil Kumar";
console.log(firstName);

const isAdmin:boolean=true;
console.log(isAdmin);

const validateRole=(isAdmin:boolean):void=>
{
    if(isAdmin)
    {
        console.log("Role is Admin");
    }
    else{
        console.log("Role is user");
    }

}
validateRole(isAdmin);

const validateAdmin=(isAdmin:boolean):string=>
{
    if(isAdmin)
    {
        return "Admin"
    }
    else
    {
        return "User"
    }

};

const result:string=validateAdmin(isAdmin);
console.log(result);


const fetchUsers=async():Promise<unknown>=>
{
    try
    {
       const data=await fetch("http://fakestoreapi.com/products");
       const result=await data.json();
       return result;
    }
    catch(err)
    {
      console.log(err);
      return null;
    }
}

const handleData=async()=>
{
    const result=await fetchUsers();
    if(Array.isArray(result))
    {
        const totalUsers:number=result.length;
        console.log(totalUsers)
    }
}

handleData();


interface User{
    id:number,
    name:string
}

const usersArray:User|User[]=[{id:1,name:"Senthil"},
                              {id:2,name:'Kumar'},
                              {id:3,name:"Thangaraj"}
                            ]

console.log(usersArray);

type Category="Electronics"|"Sports"|"Clothing"

interface IProduct{
   id:number,
   name:string,
   getProductDetails():string
}

class Product implements IProduct
{
    id: number;
    name: string;
    category:Category;

    constructor(id:number,name:string,category:Category)
    {
        this.id=id;
        this.name=name;
        this.category=category;
    }

    getProductDetails(): string {
        return `The Product Id is ${this.id} and Product Name is ${this.name} and this Product Category is ${this.category} `
    }


}

const product1=new Product(1,"Vivo Phone","Electronics");
console.log(product1.getProductDetails());




