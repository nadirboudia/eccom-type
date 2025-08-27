import styles from './Mainlayout.module.css';
import { Container } from 'react-bootstrap';
import Header from '../../common/Header/Header';
import Footer from '../../Footer/Footer';
import { Outlet } from 'react-router-dom';
const {container , wrapper} = styles; 
function Mainlayout() {

  return <Container className={container}>
  
  <Header/>
      <div className={wrapper}><Outlet/></div>
      <Footer/>
   </Container>
  
}

export default Mainlayout;
