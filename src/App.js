import './App.css';
import api from './api/axiosConfig';
import { useEffect, useState } from 'react';
import Layout from './components/Layout';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/home/Home';
import Header from './components/header/Header';
import Trailer from './components/trailer/Trailer';
import Reviews from './components/reviews/Reviews';
import Register from './components/auth/Register';
import Login from './components/auth/Login';

function App() {
  const [movies, setMovies] = useState();
  const [movie,setMovie]=useState();
  const [reviews, setReviews]=useState();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const getMovies = async () => {
   try {
     const response = await api.get("/api/v1/movies");
     setMovies(response.data);
   } catch (err) {
     console.log(err);
   }
  };

  const getMovieData=async(movieId)=>{
    try {
      const response=await api.get(`/api/v1/movies/${movieId}`);
      const singleMovie=response.data;
      setMovie(singleMovie);
      setReviews(singleMovie.reviews);
    }catch(error){

    }

  }
  useEffect(() => {
    getMovies();
  }, []);

  return (
    <div className="App">
      <Header/>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/" element={<Layout />}>
           <Route index element={<Home movies={movies}/>} />
           <Route path="/Trailer/:ytTrailerId" element={<Trailer/>}></Route>
           <Route path="/Reviews/:movieId" element={<Reviews getMovieData={getMovieData} movie={movie} reviews={reviews} setReviews={setReviews}/>}></Route>
        </Route>
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
      </Routes>
    </div>
  );
}

export default App;
