FROM golang:1.18-alpine AS builder

WORKDIR /app
COPY main.go .
RUN go mod init guestbook && go mod tidy && CGO_ENABLED=0 go build -o /guestbook main.go

FROM ubuntu:22.04
WORKDIR /app
COPY --from=builder /guestbook /app/guestbook
COPY public/index.html /app/public/index.html
COPY public/script.js /app/public/script.js
COPY public/style.css /app/public/style.css
COPY public/jquery.min.js /app/public/jquery.min.js
EXPOSE 3000
CMD ["./guestbook"]
