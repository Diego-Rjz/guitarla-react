function Carrito({ carrito, total, actualizarCantidad, eliminarDelCarrito, vaciarCarrito }) {
  return (
    <div id="carrito" className="bg-white p-3" style={{ display: 'block' }}>
      {carrito.length === 0 ? (
        <p className="text-center">El carrito esta vacío</p>
      ) : (
        <>
          <table className="w-100 table">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {carrito.map(item => (
                <tr key={item.id}>
                  <td>
                    <img
                      className="img-fluid"
                      src={`/img/${item.image}.jpg`}
                      alt={`imagen guitarra ${item.name}`}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td className="fw-bold">${item.price}</td>
                  <td className="flex align-items-start gap-4">
                    <button
                      type="button"
                      className="btn btn-dark"
                      onClick={() => actualizarCantidad(item, item.cantidad - 1)}
                    >
                      -
                    </button>
                    {item.cantidad}
                    <button
                      type="button"
                      className="btn btn-dark"
                      onClick={() => actualizarCantidad(item, item.cantidad + 1)}
                    >
                      +
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-danger"
                      type="button"
                      onClick={() => eliminarDelCarrito(item.id)}
                    >
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-end">
            Total a pagar: <span className="fw-bold">${total}</span>
          </p>
          <button
            className="btn btn-dark w-100 mt-3 p-2"
            onClick={vaciarCarrito}
          >
            Vaciar Carrito
          </button>
        </>
      )}
    </div>
  )
}

export default Carrito
