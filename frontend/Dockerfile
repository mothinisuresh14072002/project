# 1. Use Node.js
FROM node:20-alpine

# 2. Set directory
WORKDIR /app

# 3. Copy dependencies
COPY package*.json ./

# 4. Install
RUN npm install

# 5. Copy code
COPY . .

# 6. Expose Vite's default port
EXPOSE 5173

# 7. Start Vite with host flag so it's accessible outside the container
CMD ["npm", "run", "dev", "--", "--host"]
