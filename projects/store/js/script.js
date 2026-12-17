const getProducts = async () => {
    const response = await axios.get('http://localhost:3000/products')
    return response.data;
}

getProducts();

const renderProducts = () => {
    
}

window.onload = async () => {
    const products = await getProducts();
    
    
    renderProducts();
}