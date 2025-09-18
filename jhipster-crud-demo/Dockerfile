# Bước 1: Build ứng dụng bằng Gradle (nếu dùng Maven thì đổi ở dưới)
FROM eclipse-temurin:22-jdk AS build

WORKDIR /app
COPY . .

RUN ./gradlew bootJar --no-daemon

# Bước 2: Runtime container
FROM eclipse-temurin:22-jre

WORKDIR /app
COPY --from=build /app/build/libs/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java","-jar","app.jar"]
