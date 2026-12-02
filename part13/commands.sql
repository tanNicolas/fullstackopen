CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  author text,
  url text NOT NULL,
  title text NOT NULL,
  likes int DEFAULT 0 NOT NULL
);

INSERT INTO blogs (author, url, title) values ('Jeff Atwood', 'https://blog.codinghorror.com/', 'CODING HORROR');
INSERT INTO blogs (author, url, title) values ('Stack Overflow', 'https://stackoverflow.blog/', 'Stack Overflow Blog');