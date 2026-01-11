import React  from 'react'
import Component from '../Templates/Component'
import Mainlayout from '../Templates/MainLayout';
const Tips = () => {
  const tips = [
        { id: 1, title: "ทะเลกระบี่-หมู่เกาะพีพี", duration: 3, price: 4900 , type:"ในประเทศ"},
        { id: 2, title: "ดอยอินทนนท์-เชียงใหม่", duration: 4, price: 6500 , type:"ในประเทศ"},
        { id: 3, title: "โตเกียว-ฟูจิ", duration: 5, price: 32900 , type:"ต่างประเทศ"},
        { id: 4, title: "เที่ยวโซลตามรอยซีรีส์ดัง", duration: 4, price: 21500 , type:"ต่างประเทศ"},
    ];
    return (
        <Mainlayout>
            <h1 className="text-xl font-semibold ms-25 p-3">แพคเกจทัวร์</h1>
            <hr className="p-2 mx-30 bg-beige-500" />
            <br />
            <div className="p-1 mx-5 border-5 ">
                {tips.map((c) => (
                    <Component
                        key={c.id}
                        {...c}
                        title={c.title}
                        duration={c.duration}
                        price={c.price}
                        type={c.type}

                    />
                ))}
            </div>
        </Mainlayout>
    );
};


export default Tips