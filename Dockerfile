# Use a lightweight Nginx image to serve the static files
FROM nginx:alpine

# Copy the static web files to the default Nginx html directory
COPY portfolio /usr/share/nginx/html

# Expose port 80 to the outside world
EXPOSE 80

# Start Nginx when the container launches
CMD ["nginx", "-g", "daemon off;"]
