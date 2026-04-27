import React, { FC, useEffect, useState } from 'react';
import './MyNavbar.scss';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavDropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch, useSelector } from 'react-redux';
import { userLogout } from '../../redux/slices/userSlice';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';

interface MyNavbarbarProps { }

const MyNavbar: FC<MyNavbarbarProps> = () => {

  const userSlice = useSelector((allStore: any) => allStore.userSlice.userDetails);

  const [name, setName] = useState<string | null>(null);
  const navigate = useNavigate();
  const despatch = useDispatch()
  useEffect(() => {

    const storedName = localStorage.getItem('name');
    if (storedName) {
      setName(storedName);
    }
  }, []);
  const userImage = "https://i.pravatar.cc/150?img=3";

  return (
    <div className="MyNavbar">
      <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          <Nav className="me-auto">
            <Nav.Link href="home">Home</Nav.Link>
            <Nav.Link href="product">ProductList</Nav.Link>
            {userSlice.isAdmin && (<Nav.Link href="addProduct">Add product</Nav.Link>)}
            <Nav.Link href="cart">🛒 Cart</Nav.Link>
          </Nav>

          <Nav className="ms-auto align-items-center">
            <img
              src={userImage}
              alt="Profile"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                objectFit: 'cover',
                marginRight: 10,
                cursor: 'pointer'
              }}
            />
            <NavDropdown title={
              userSlice && userSlice.name ? (
                <span style={{ fontWeight: 'bold' }}>שלום {userSlice.name}</span>
              ) : (
                <span>התחבר</span>
              )

            }
              id="user-nav-dropdown" align="end">
              <NavDropdown.Item href="profile">פרופיל</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item onClick={() => { despatch(userLogout(userSlice)); navigate("/login") }} >התנתק</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Container>
      </Navbar>
      <Outlet></Outlet>
    </div>
  );
};

export default MyNavbar;
