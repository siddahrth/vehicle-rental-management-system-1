
import { useMemo, useState } from 'react'
import './App.css'


 
const seedVehicles = [
  { id: 1, name: 'Hyundai Creta', category: 'SUV', seats: 5, pricePerDay: 2500, image: '/cars/creta.jpg' },
  { id: 2, name: 'Maruti Swift', category: 'Hatchback', seats: 5, pricePerDay: 1500, image: '/cars/swift.jpg' },
  { id: 3, name: 'Honda City', category: 'Sedan', seats: 5, pricePerDay: 2200, image: '/cars/city.jpg' },
  { id: 4, name: 'Toyota Fortuner', category: 'SUV', seats: 7, pricePerDay: 4500, image: '/cars/fortuner.jpg' },
  { id: 5, name: 'BMW 3 Series', category: 'Luxury', seats: 5, pricePerDay: 6500, image: '/cars/bmw.jpg' },
  { id: 6, name: 'Tata Nexon', category: 'SUV', seats: 5, pricePerDay: 2000, image: '/cars/nexon.jpg' }
]


const demoUsers = [
  { name: 'Admin', email: 'admin@driveeasy.com', password: 'admin123', role: 'Admin' },
  { name: 'Manager', email: 'manager@driveeasy.com', password: 'manager123', role: 'Rental Manager' }
]

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
}).format(value)

export default function App() {
  // Authentication
  const [users, setUsers] = useState(demoUsers)
  const [authenticated, setAuthenticated] = useState(false)
  const [authMode, setAuthMode] = useState('Login')
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [registerData, setRegisterData] = useState({
    name: '', email: '', password: '', confirmPassword: ''
  })
  const [currentUser, setCurrentUser] = useState(null)

  // Application state
  const [role, setRole] = useState('Customer')
  const [page, setPage] = useState('Role Menu')
  const [vehicles, setVehicles] = useState(seedVehicles)
  const [bookings, setBookings] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const [customer, setCustomer] = useState({ name: '', email: '' })
  const [dates, setDates] = useState({ pickup: '', dropoff: '' })
  const [newVehicle, setNewVehicle] = useState({
    name: '', category: 'SUV', seats: 5, pricePerDay: ''
  })

  // Login
  const handleLogin = event => {
    event.preventDefault()

    const foundUser = users.find(
      user =>
        user.email.toLowerCase() === loginData.email.trim().toLowerCase() &&
        user.password === loginData.password
    )

    if (!foundUser) {
      alert('Invalid email or password. Please try again.')
      return
    }

    setCurrentUser(foundUser)
    setCustomer({ name: foundUser.name, email: foundUser.email })
    setRole(foundUser.role)
    setAuthenticated(true)
    setPage('Role Menu')
    setLoginData({ email: '', password: '' })
  }

  // Customer registration
  const handleRegister = event => {
    event.preventDefault()

    if (registerData.password.length < 6) {
      alert('Password must contain at least 6 characters.')
      return
    }

    if (registerData.password !== registerData.confirmPassword) {
      alert('Passwords do not match.')
      return
    }

    const emailExists = users.some(
      user => user.email.toLowerCase() === registerData.email.trim().toLowerCase()
    )

    if (emailExists) {
      alert('This email is already registered. Please login.')
      return
    }

    const newUser = {
      name: registerData.name.trim(),
      email: registerData.email.trim(),
      password: registerData.password,
      role: 'Customer'
    }

    setUsers(old => [...old, newUser])
    setCurrentUser(newUser)
    setCustomer({ name: newUser.name, email: newUser.email })
    setRole('Customer')
    setAuthenticated(true)
    setPage('Role Menu')
    setRegisterData({ name: '', email: '', password: '', confirmPassword: '' })

    alert('Registration successful! Welcome to DriveEasy.')
  }

  const logout = () => {
    setAuthenticated(false)
    setCurrentUser(null)
    setAuthMode('Login')
    setPage('Role Menu')
    setSelected(null)
  }

  // Select dashboard
  const goRole = value => {
    if (currentUser?.role !== value && currentUser?.role !== 'Admin') {
      alert('You are not authorized to access this dashboard.')
      return
    }

    setRole(value)
    setPage(
      value === 'Customer'
        ? 'Home'
        : value === 'Admin'
          ? 'Admin Dashboard'
          : 'Manager Dashboard'
    )
  }

  const filteredVehicles = useMemo(
    () => vehicles.filter(v =>
      v.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || v.category === category)
    ),
    [vehicles, search, category]
  )

  const rentalDays = dates.pickup && dates.dropoff
    ? Math.max(
        0,
        Math.ceil((new Date(dates.dropoff) - new Date(dates.pickup)) / 86400000)
      )
    : 0

  // Submit booking
  const submitBooking = event => {
    event.preventDefault()

    if (!selected || !customer.name.trim() || !customer.email.trim() || rentalDays < 1) {
      alert('Enter your details and select a valid pickup and return date.')
      return
    }

    const overlaps = bookings.some(b =>
      b.vehicleId === selected.id &&
      ['Pending', 'Approved', 'Picked Up'].includes(b.status) &&
      dates.pickup < b.dropoff &&
      dates.dropoff > b.pickup
    )

    if (overlaps) {
      alert('This vehicle already has a booking during those dates.')
      return
    }

    setBookings(old => [...old, {
      id: Date.now(),
      vehicleId: selected.id,
      vehicle: selected.name,
      customer: customer.name,
      email: customer.email,
      pickup: dates.pickup,
      dropoff: dates.dropoff,
      days: rentalDays,
      total: selected.pricePerDay * rentalDays,
      status: 'Pending',
      payment: 'Unpaid'
    }])

    setSelected(null)
    setDates({ pickup: '', dropoff: '' })
    setPage('My Bookings')
    alert('Booking request submitted successfully!')
  }

  const updateBooking = (id, changes) =>
    setBookings(old => old.map(b => b.id === id ? { ...b, ...changes } : b))

  // Add vehicle
  const addVehicle = event => {
    event.preventDefault()

    setVehicles(old => [...old, {
      ...newVehicle,
      id: Date.now(),
      seats: Number(newVehicle.seats),
      pricePerDay: Number(newVehicle.pricePerDay)
    }])

    setNewVehicle({
      name: '', category: 'SUV', seats: 5, pricePerDay: ''
    })

    alert('Vehicle added successfully.')
  }

  const nav = role === 'Customer'
    ? ['Role Menu', 'Home', 'Vehicles', 'My Bookings']
    : role === 'Admin'
      ? ['Role Menu', 'Admin Dashboard', 'Manage Vehicles', 'Manage Bookings', 'Payments']
      : ['Role Menu', 'Manager Dashboard', 'Pickup & Return']

  // Booking list
  const bookingsView = (manager = false) => {
    const rows = manager
      ? bookings.filter(b => ['Approved', 'Picked Up'].includes(b.status))
      : role === 'Customer'
        ? bookings.filter(b => b.email === currentUser?.email)
        : bookings

    return (
      <div className="panel">
        <h2>{manager ? 'Pickup & Return Queue' : 'Bookings'}</h2>

        {rows.length === 0 && (
          <p className="muted">No bookings to display yet.</p>
        )}

        {rows.map(b => (
          <div className="booking-row" key={b.id}>
            <div>
              <strong>{b.vehicle}</strong> · {b.customer}
              <p>{b.pickup} → {b.dropoff} · {b.days} day(s)</p>
              <p>
                {money(b.total)} · <span className="status">{b.status}</span>
                {' '}· Payment: {b.payment}
              </p>
              {b.lateFee > 0 && <p>Late fee: {money(b.lateFee)}</p>}
            </div>

            <div className="actions">
              {role === 'Admin' && b.status === 'Pending' && (
                <>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => updateBooking(b.id, { status: 'Approved' })}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => updateBooking(b.id, { status: 'Rejected' })}
                  >
                    Reject
                  </button>
                </>
              )}

              {role === 'Rental Manager' && b.status === 'Approved' && (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => updateBooking(b.id, { status: 'Picked Up' })}
                >
                  Record pickup
                </button>
              )}

              {role === 'Rental Manager' && b.status === 'Picked Up' && (
                <button
                  className="btn btn-dark btn-sm"
                  onClick={() => {
                    const actual = prompt('Actual return date (YYYY-MM-DD):')
                    if (!actual) return

                    const lateDays = Math.max(
                      0,
                      Math.ceil((new Date(actual) - new Date(b.dropoff)) / 86400000)
                    )

                    updateBooking(b.id, {
                      status: 'Completed',
                      lateFee: lateDays * 1000,
                      actualReturn: actual,
                      payment: 'Pending'
                    })
                  }}
                >
                  Record return
                </button>
              )}

              {role === 'Admin' && b.status === 'Completed' && b.payment !== 'Paid' && (
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => updateBooking(b.id, { payment: 'Paid' })}
                >
                  Mark paid
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Vehicle cards
  const vehicleCards = (
    <div className="vehicle-grid">
      {filteredVehicles.map(v => (
        <article className="vehicle-card" key={v.id}>
          <div className="car-art"><div className="car-art">
  <img
    src={v.image}
    alt={v.name}
    onError={(e) => {
      e.currentTarget.style.display = 'none'
    }}
  />
</div></div>

          <div className="p-3">
            <span className="tag">{v.category}</span>
            <h3 className="mt-3">{v.name}</h3>
            <p className="muted">{v.seats} seats · Daily rental</p>

            <div className="d-flex justify-content-between align-items-center gap-2">
              <strong className="price">{money(v.pricePerDay)} / day</strong>

              {role === 'Customer' && (
                <button
                  className="btn btn-orange"
                  onClick={() => {
                    setSelected(v)
                    setPage('Book Vehicle')
                  }}
                >
                  Book now
                </button>
              )}
            </div>
          </div>
        </article>
      ))}

      {filteredVehicles.length === 0 && (
        <p>No vehicles match your search.</p>
      )}
    </div>
  )

  // Login and registration screens
  if (!authenticated) {
    return (
      <main className="container section narrow">
        <div className="panel">
          <div className="text-center mb-4">
            <h1 className="brand">Drive<span>Easy.</span></h1>
            <p className="muted">Vehicle Rental Management System</p>
          </div>

          {authMode === 'Login' ? (
            <>
              <h2 className="text-center mb-4">Welcome Back!</h2>
              <p className="text-center muted">Login to your DriveEasy account.</p>

              <form onSubmit={handleLogin}>
                <label className="form-label">Email address</label>
                <input
                  className="form-control mb-3"
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={loginData.email}
                  onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                />

                <label className="form-label">Password</label>
                <input
                  className="form-control mb-3"
                  type="password"
                  placeholder="Enter your password"
                  required
                  value={loginData.password}
                  onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                />

                <button className="btn btn-orange w-100 mt-2" type="submit">
                  Login
                </button>
              </form>

              <p className="text-center mt-4">
                Don't have an account?{' '}
                <button
                  className="btn btn-link"
                  onClick={() => setAuthMode('Register')}
                >
                  Register here
                </button>
              </p>

              <div className="panel mt-3">
                <strong>Demo Admin Login</strong>
                <p className="small mb-1">Email: admin@driveeasy.com</p>
                <p className="small mb-0">Password: admin123</p>
                <hr />
                <strong>Demo Manager Login</strong>
                <p className="small mb-1">Email: manager@driveeasy.com</p>
                <p className="small mb-0">Password: manager123</p>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-center mb-4">Create Account</h2>
              <p className="text-center muted">Register as a new customer.</p>

              <form onSubmit={handleRegister}>
                <label className="form-label">Full name</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  value={registerData.name}
                  onChange={e => setRegisterData({ ...registerData, name: e.target.value })}
                />

                <label className="form-label">Email address</label>
                <input
                  className="form-control mb-3"
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={registerData.email}
                  onChange={e => setRegisterData({ ...registerData, email: e.target.value })}
                />

                <label className="form-label">Password</label>
                <input
                  className="form-control mb-3"
                  type="password"
                  placeholder="Minimum 6 characters"
                  minLength="6"
                  required
                  value={registerData.password}
                  onChange={e => setRegisterData({ ...registerData, password: e.target.value })}
                />

                <label className="form-label">Confirm password</label>
                <input
                  className="form-control mb-3"
                  type="password"
                  placeholder="Confirm your password"
                  required
                  value={registerData.confirmPassword}
                  onChange={e => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                />

                <button className="btn btn-orange w-100 mt-2" type="submit">
                  Create Account
                </button>
              </form>

              <p className="text-center mt-4">
                Already registered?{' '}
                <button
                  className="btn btn-link"
                  onClick={() => setAuthMode('Login')}
                >
                  Login here
                </button>
              </p>
            </>
          )}
        </div>

        <footer className="footer text-center">
          DriveEasy · Vehicle Rental Management System
        </footer>
      </main>
    )
  }

  return (
    <>
      <header className="topbar">
        <button className="brand" onClick={() => setPage('Role Menu')}>
          Drive<span>Easy.</span>
        </button>

        <nav>
          {nav.map(item => (
            <button
              key={item}
              className={page === item ? 'active' : ''}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="d-flex align-items-center gap-2">
          <span className="small text-white">
            {currentUser?.name}
          </span>
          <button className="btn btn-outline-light btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {/* Main menu with three role dashboards */}
      {page === 'Role Menu' && (
        <main className="container section">
          <h1 className="text-center">Main Menu</h1>
          <p className="muted text-center">
            Welcome, {currentUser?.name}. Select your dashboard.
          </p>

          <div className="feature-grid mt-5">
            {currentUser?.role === 'Customer' && (
              <div className="panel text-center">
                <div className="display-3">👤</div>
                <h2>Customer</h2>
                <p className="muted">Browse vehicles, book rentals and view your bookings.</p>
                <button className="btn btn-orange" onClick={() => goRole('Customer')}>
                  Customer Dashboard
                </button>
              </div>
            )}

            {currentUser?.role === 'Admin' && (
              <div className="panel text-center">
                <div className="display-3">🛡️</div>
                <h2>Admin</h2>
                <p className="muted">Manage vehicles, approve bookings and track payments.</p>
                <button className="btn btn-orange" onClick={() => goRole('Admin')}>
                  Admin Dashboard
                </button>
              </div>
            )}

            {currentUser?.role === 'Rental Manager' && (
              <div className="panel text-center">
                <div className="display-3">🚗</div>
                <h2>Rental Manager</h2>
                <p className="muted">Manage vehicle pickup, returns and rental operations.</p>
                <button className="btn btn-orange" onClick={() => goRole('Rental Manager')}>
                  Manager Dashboard
                </button>
              </div>
            )}
          </div>
        </main>
      )}

      {/* Customer home */}
      {role === 'Customer' && page === 'Home' && (
        <>
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
              <h1>Find your perfect<br /><span>rental vehicle.</span></h1>
              <p>Simple bookings, clear pricing and comfortable journeys.</p>
              <button
                className="btn btn-orange btn-lg"
                onClick={() => setPage('Vehicles')}
              >
                Explore vehicles →
              </button>
            </div>
            <div className="hero-car" aria-hidden="true">🚙</div>
          </section>

          <main className="container section">
            <h2>Why choose DriveEasy?</h2>

            <div className="feature-grid">
              <div className="panel">🚗 <h3>Vehicle choice</h3><p className="muted">Browse different vehicle categories.</p></div>
              <div className="panel">📅 <h3>Easy booking</h3><p className="muted">Choose pickup and return dates.</p></div>
              <div className="panel">💳 <h3>Clear pricing</h3><p className="muted">See an estimated rental total.</p></div>
            </div>

            <h2 className="mt-5">Popular vehicles</h2>
            {vehicleCards}
          </main>
        </>
      )}

      {/* Customer vehicles */}
      {role === 'Customer' && page === 'Vehicles' && (
        <main className="container section">
          <h1>Explore vehicles</h1>
          <p className="muted">Search and filter the available fleet.</p>

          <div className="filters">
            <input
              className="form-control"
              placeholder="Search by vehicle name"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              className="form-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {['All', 'SUV', 'Sedan', 'Hatchback', 'Luxury'].map(x => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>

          {vehicleCards}
        </main>
      )}

      {/* Customer booking */}
      {role === 'Customer' && page === 'Book Vehicle' && (
        <main className="container narrow section">
          <div className="panel">
            <h1>Book {selected?.name}</h1>
            <p className="muted">
              Estimated rate: {money(selected?.pricePerDay || 0)} per day
            </p>

            <form onSubmit={submitBooking}>
              <label className="form-label">Full name</label>
              <input
                className="form-control mb-3"
                required
                value={customer.name}
                onChange={e => setCustomer({ ...customer, name: e.target.value })}
              />

              <label className="form-label">Email address</label>
              <input
                className="form-control mb-3"
                type="email"
                required
                value={customer.email}
                onChange={e => setCustomer({ ...customer, email: e.target.value })}
              />

              <label className="form-label">Pickup date</label>
              <input
                className="form-control mb-3"
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                required
                value={dates.pickup}
                onChange={e => setDates({ ...dates, pickup: e.target.value, dropoff: '' })}
              />

              <label className="form-label">Return date</label>
              <input
                className="form-control mb-3"
                type="date"
                min={dates.pickup || new Date().toISOString().slice(0, 10)}
                required
                value={dates.dropoff}
                onChange={e => setDates({ ...dates, dropoff: e.target.value })}
              />

              <div className="estimate">
                <span>Rental days: {rentalDays}</span>
                <strong>
                  Estimated total: {money((selected?.pricePerDay || 0) * rentalDays)}
                </strong>
              </div>

              <button className="btn btn-orange w-100 mt-3" type="submit">
                Submit booking request
              </button>
            </form>
          </div>
        </main>
      )}

      {role === 'Customer' && page === 'My Bookings' && (
        <main className="container section">
          <h1>My bookings</h1>
          {bookingsView()}
        </main>
      )}

      {/* Admin dashboard */}
      {role === 'Admin' && page === 'Admin Dashboard' && (
        <main className="container section">
          <h1>Admin Dashboard</h1>

          <div className="stats">
            <div className="panel"><span>Total vehicles</span><h2>{vehicles.length}</h2></div>
            <div className="panel"><span>Total bookings</span><h2>{bookings.length}</h2></div>
            <div className="panel"><span>Pending requests</span><h2>{bookings.filter(b => b.status === 'Pending').length}</h2></div>
            <div className="panel"><span>Approved</span><h2>{bookings.filter(b => b.status === 'Approved').length}</h2></div>
          </div>

          {bookingsView()}
        </main>
      )}

      {/* Admin vehicle management */}
      {role === 'Admin' && page === 'Manage Vehicles' && (
        <main className="container section">
          <h1>Manage Vehicles</h1>

          <div className="panel">
            <form onSubmit={addVehicle} className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Vehicle name</label>
                <input
                  className="form-control"
                  required
                  value={newVehicle.name}
                  onChange={e => setNewVehicle({ ...newVehicle, name: e.target.value })}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={newVehicle.category}
                  onChange={e => setNewVehicle({ ...newVehicle, category: e.target.value })}
                >
                  {['SUV', 'Sedan', 'Hatchback', 'Luxury'].map(x => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <label className="form-label">Seats</label>
                <input
                  className="form-control"
                  type="number"
                  min="1"
                  value={newVehicle.seats}
                  onChange={e => setNewVehicle({ ...newVehicle, seats: e.target.value })}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Rate per day (₹)</label>
                <input
                  className="form-control"
                  type="number"
                  min="1"
                  required
                  value={newVehicle.pricePerDay}
                  onChange={e => setNewVehicle({ ...newVehicle, pricePerDay: e.target.value })}
                />
              </div>

              <div className="col-12">
                <button className="btn btn-orange">Add vehicle</button>
              </div>
            </form>
          </div>

          {vehicleCards}
        </main>
      )}

      {role === 'Admin' && page === 'Manage Bookings' && (
        <main className="container section">
          <h1>Manage Bookings</h1>
          {bookingsView()}
        </main>
      )}

      {role === 'Admin' && page === 'Payments' && (
        <main className="container section">
          <h1>Payment History</h1>
          {bookings.map(b => (
            <div className="panel" key={b.id}>
              {b.customer} · {b.vehicle} · Rental {money(b.total)}
              · Late fee {money(b.lateFee || 0)} · {b.payment}
            </div>
          ))}
        </main>
      )}

      {/* Rental Manager */}
      {role === 'Rental Manager' && (
        <main className="container section">
          <h1>
            {page === 'Pickup & Return'
              ? 'Pickup & Return'
              : 'Rental Manager Dashboard'}
          </h1>
          {bookingsView(true)}
        </main>
      )}

      <footer className="footer">
        <strong>DriveEasy.</strong>
        <p>Vehicle Rental Management System</p>
      </footer>
    </>
  )
}

