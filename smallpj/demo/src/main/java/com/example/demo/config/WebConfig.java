package com.example.demo.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Serve trailers
        registry.addResourceHandler("/uploads/trailers/**")
                .addResourceLocations("file:C:/Users/USER/Desktop/crud/smallpj/demo/uploads/trailers/");

        // Serve images
        registry.addResourceHandler("/uploads/images/**")
                .addResourceLocations("file:C:/Users/USER/Desktop/crud/smallpj/demo/uploads/images/");

        registry.addResourceHandler("/uploads/profile-images/**")
                .addResourceLocations("file:C:/Users/USER/Desktop/crud/smallpj/demo/uploads/profile-images/");
    }


}