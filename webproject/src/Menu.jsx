import { Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { FiStar, FiArrowRight } from 'react-icons/fi';
import dish1 from './image/menudish1.avif';
import dish2 from './image/menudish2.avif';
import dish3 from './image/menudish3.avif';
import dish4 from './image/menudish4.avif';
import dish5 from './image/menudish5.avif';
import dish6 from './image/menudish6.avif';
import dish7 from './image/menudish7.avif';
import dish8 from './image/menudish8.avif';
import './App.css';

const Menu = () => {
  // Menu data with image references
  const menuData = [
    {
      category: "Starters",
      items: [
        {
          name: "Truffle Arancini",
          description: "Crispy risotto balls with black truffle & mozzarella",
          price: "$14",
          popular: true,
          image: dish1
        },
        {
          name: "Bruschetta",
          description: "Toasted bread with tomatoes, garlic & fresh basil",
          price: "$9",
          image: dish2
        },
        {
          name: "Calamari",
          description: "Crispy fried squid with lemon aioli",
          price: "$12",
          popular: true,
          image: dish3
        }
      ]
    },
    {
      category: "Main Courses",
      items: [
        {
          name: "Filet Mignon",
          description: "8oz grass-fed beef with truffle mashed potatoes",
          price: "$32",
          popular: true,
          image: dish4
        },
        {
          name: "Grilled Salmon",
          description: "With lemon butter sauce & seasonal vegetables",
          price: "$26",
          image: dish5
        },
        {
          name: "Mushroom Risotto",
          description: "Creamy arborio rice with wild mushrooms",
          price: "$18",
          image: dish6
        }
      ]
    },
    {
      category: "Desserts",
      items: [
        {
          name: "Chocolate Lava Cake",
          description: "Warm chocolate cake with molten center",
          price: "$10",
          popular: true,
          image: dish7
        },
        {
          name: "Tiramisu",
          description: "Classic Italian coffee-flavored dessert",
          price: "$9",
          image: dish8
        }
      ]
    }
  ];

  return (
    <section id="menu1" className="menu-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">
            Our <span>Exquisite</span> Menu
          </h2>
          <div className="divider"></div>
          {/* <p className="section-subtitle">
            Each dish crafted with passion and premium ingredients
          </p> */}
        </div>

        <Tabs defaultActiveKey="starters" id="menu-tabs" className="mb-4">
          {menuData.map((category, index) => (
            <Tab 
              key={index}
              eventKey={category.category.toLowerCase().replace(' ', '-')} 
              title={category.category}
            >
              <Row className="mt-4 g-4">
                {category.items.map((item, itemIndex) => (
                  <Col lg={6} key={itemIndex}>
                    <div className={`menu-item ${item.popular ? 'popular' : ''}`}>
                      <Row className="align-items-center">
                        <Col md={4} className="pe-0">
                          <div 
                            className="menu-item-image"
                            style={{ backgroundImage: `url(${item.image})` }}
                          ></div>
                        </Col>
                        <Col md={8}>
                          <div className="menu-item-content">
                            <div className="d-flex justify-content-between align-items-start">
                              <h5>
                                {item.name}
                                {item.popular && <FiStar className="ms-2" />}
                              </h5>
                              <span className="price">{item.price}</span>
                            </div>
                            <p className="description">{item.description}</p>
                            <button className="view-details-btn">
                              View Details <FiArrowRight className="ms-2" />
                            </button>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                ))}
              </Row>
            </Tab>
          ))}
        </Tabs>
      </Container>
    </section>
  );
};

export default Menu;