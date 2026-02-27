let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột khong day Logitech", price: 45, category: "Phụ kiện", inStock: true },
{ id: "P03", name: "Ban phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];
function findProduct(){
    let result = products.filter((value)=>{
        return value.id=="P03";
    })
    if(!result){
        alert("Not found product");
    }else{
        let printOut = products.forEach((value)=>{
            return console.log(`id: ${value.id}, name: ${value.name}, price:${value.price}, category:${value.category}, inStock:${value.inStock}`);
            
        })
    }
}
findProduct();
function checkPrice(){
    let checking = products.every((value)=>{
        return value.price>0;
    })
    if(checking){
        alert(`Price data suitable`);
    }else{
        alert(`Found product not updated price yet`);
    }
}
checkPrice();
function formatDisplay(){
    let checkBoolean = products.filter((value)=>{
        return value.inStock= true ? " On stock ":" Out of stock ";
    })
    let catalogDisplay = products.forEach((value)=>{
        return console.log(`${value.name}-${value.price}-${value.inStock}`);
        
    })
}
formatDisplay();