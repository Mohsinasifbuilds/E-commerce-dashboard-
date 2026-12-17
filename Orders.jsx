export default function Orders() {
  return (
    <div>
      <h1>Orders & Order Details</h1>

      <div className="whiteBox">
        <h3>Order #1023</h3>
        <p>Customer: Ahmed Khan | Total: Rs 2500 | Status: Delivered</p>
        <p>Items: Kurti x1</p>
        <button className="view" onClick={() => alert('Order Details: Kurti, Address: Gulshan Karachi, Payment: COD')}>
          View Details
        </button>
      </div>

      <div className="whiteBox">
        <h3>Order #1024</h3>
        <p>Customer: Fatima | Total: Rs 4500 | Status: Pending</p>
        <button className="view">View Details</button>
      </div>

    </div>
  )
}
