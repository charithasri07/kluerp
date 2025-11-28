import React from 'react'

const Electronics = () => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)', // 3 items per row
        gap: '20px',
      }}
    >
      {/* Product 1 */}
      <div
        style={{
          border: '1px solid gray',
          padding: '10px',
          textAlign: 'center',
          height: '250px', // equal height
        }}
      >
        <img src="3.4.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>50,999Rs</button>&nbsp;
          <button>Add to cart</button>
        </div>
      </div>

      {/* Product 2 */}
      <div
        style={{
          border: '1px solid gray',
          padding: '10px',
          textAlign: 'center',
          height: '250px',
        }}
      >
        <img src="3.5.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>2,999Rs</button>&nbsp;
          <button>Add to cart</button>
        </div>
      </div>

      {/* Product 3 */}
      <div
        style={{
          border: '1px solid gray',
          padding: '10px',
          textAlign: 'center',
          height: '250px',
        }}
      >
        <img src="3.6.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>1,999Rs</button>&nbsp;
          <button>Add to cart</button>
        </div>
      </div>

           
    </div>
  )
}

export default Electronics
