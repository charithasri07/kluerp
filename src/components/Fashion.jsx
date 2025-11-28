import React from 'react'

const Fashion = () => {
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
        <img src="3.1.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>899Rs</button>&nbsp;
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
        <img src="3.2.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>399Rs</button>&nbsp;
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
        <img src="3.3.jpg" alt="not found" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        <div>
          <button>699Rs</button>&nbsp;
          <button>Add to cart</button>
        </div>
      </div>

    </div>
  )
}

export default Fashion
