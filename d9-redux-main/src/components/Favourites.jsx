import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

const Favourites = () => {
  const favourites = useSelector((state) => state.favourites.favourites);
  const dispatch = useDispatch();

  const removeFromFavourites = (company) => {
    dispatch({
      type: "REMOVE_FROM_FAVOURITES",
      payload: company,
    });
  };

  return (
    <Container>
      <Row>
        <Col xs={10} className="mx-auto my-3">
          <h1>Le tue aziende preferite</h1>
        </Col>

        <Col xs={10} className="mx-auto">
          {favourites.map((company, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <Link to={`/${company}`}>{company}</Link>

              <button onClick={() => removeFromFavourites(company)} style={{ marginLeft: "10px" }}>
                ❌
              </button>
            </div>
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default Favourites;
