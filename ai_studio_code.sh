# Build the Docker image
docker build -t optionpro-scanner .

# Run the container
docker run -d -p 3000:3000 -e GEMINI_API_KEY="YOUR_KEY" optionpro-scanner