package com.example.demo.dao;

import com.example.demo.Entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovieDao  extends JpaRepository<Movie,Long> {
}
