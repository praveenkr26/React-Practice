import React from 'react'

const Product = () => {

  const products = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    name: "Classic T-Shirt",
    color: "Black",
    size: "M",
    price: 999,
    discount: 20,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    name: "Running Shoes",
    color: "White",
    size: "9",
    price: 2999,
    discount: 15,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400",
    name: "Denim Jacket",
    color: "Blue",
    size: "L",
    price: 2499,
    discount: 30,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400",
    name: "Casual Hoodie",
    color: "Gray",
    size: "XL",
    price: 1999,
    discount: 25,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400",
    name: "Leather Wallet",
    color: "Brown",
    size: "Free Size",
    price: 799,
    discount: 10,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400",
    name: "Slim Fit Jeans",
    color: "Dark Blue",
    size: "32",
    price: 1799,
    discount: 18,
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
    name: "Sports Cap",
    color: "Red",
    size: "Free Size",
    price: 499,
    discount: 12,
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
    name: "Cotton Shirt",
    color: "Sky Blue",
    size: "S",
    price: 1299,
    discount: 22,
  },
];
  return (
    <div className='bg-amber-50 p-10 '>
      <h1 className='py-5 text-2xl'>Products</h1> 
      {products.map(item=> {
      console.log(item.id)
      return <div>
        <img src={item.iamge} alt="" />

        <div className="info">
          <h2>{item.name}</h2>
          <p>Color: {item.color}</p>
          <p>Size: {item.size}</p>
        </div>

        <div className="extra">
          <div className="price">{item.price}</div>
          <div className="dis">{item.discount}</div>
        </div>
      </div>
      })}

    </div>
  )
}

export default Product