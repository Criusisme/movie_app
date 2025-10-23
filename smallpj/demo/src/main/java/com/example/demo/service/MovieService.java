package com.example.demo.service;

import com.example.demo.Entity.Movie;
import com.example.demo.dao.MovieDao;
import lombok.Getter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovieService {
    @Autowired
    private MovieDao movieDao;

    public List<Movie> getAllMovies() {
        return movieDao.findAll();
    }

    public Movie getMovie(Long id) {
        return movieDao.findById(id).orElseThrow();
    }

    public Movie addMovie(Movie movie) {
        return movieDao.save(movie);
    }

    public Movie updateMovie(Long id, Movie updatedMovie) {
        Movie movie = movieDao.findById(id).orElseThrow();
        movie.setTitle(updatedMovie.getTitle());
        movie.setDescription(updatedMovie.getDescription());
        movie.setGenre(updatedMovie.getGenre());
        movie.setReleaseDate(updatedMovie.getReleaseDate());
        movie.setRating(updatedMovie.getRating());
        movie.setPosterUrl(updatedMovie.getPosterUrl());
        movie.setTrailerUrl(updatedMovie.getTrailerUrl()); // Add this line
        return movieDao.save(movie);
    }

    public void deleteMovie(Long id) {
        movieDao.deleteById(id);
    }
}