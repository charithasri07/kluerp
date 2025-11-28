import React from 'react'

const Kids = () => {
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
        <img src="3.7.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>569Rs</button>&nbsp;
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
        <img src="3.8.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>699Rs</button>&nbsp;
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
        <img src="3.9.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>299Rs</button>&nbsp;
          <button>Add to cart</button>
        </div>
      </div>

    </div>
  )
}

export default Kids
