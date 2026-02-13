import { Topic } from '@/types/topic';



export const topicNodeJs: Topic = {
  id: 0,
  topic: 'Node.js & Frameworks',
  content: [
    {
      id: 0,
      subtopic: 'Introduction to Backend Development and Node.js',
      questions: [
        { 
          id: 0,
          title: 'What is a “server” and why is it needed',
        },
        {
          id: 1,
          title: 'Installing Node.js, overview of the documentation',
        },
        {
          id: 2,
          title: 'Running the first script on Node',
        },
        {
          id: 3,
          title: 'JavaScript execution on the server',
        },
        {
          id: 4,
          title: 'Node.js architecture, V8, libuv, C++',
        },
        {
          id: 5,
          title: 'Reactor pattern and Event loop',
        },
      ]
    },
    {
      id: 1,
      subtopic: 'Global Objects and Modules',
      questions: [
        { id: 0, title: 'Modules. Ways to decompose project structure: common.js, es6 modules (.mjs and babel)' },
        { id: 1, title: 'Built-in modules: path, fs, os' },
        { id: 2, title: 'The global object, global in Node.js and constants __dirname, __filename' },
        { id: 3, title: 'Why window and document don\'t exist in Node.js?' },
        { id: 4, title: 'Debugger' },
        { id: 5, title: 'The process object' },
        { id: 6, title: 'Environment variables and dotenv, process.argv' },
        { id: 7, title: 'Why environment variables should not be in the repository' },
        { id: 8, title: 'Buffer API' },
        { id: 9, title: 'Timeouts, intervals' },
      ]
    },
    {
      id: 2,
      subtopic: 'Asynchronous Interaction with I/O',
      questions: [
        { id: 0, title: 'Events module. EventEmitter in action' },
        { id: 1, title: 'Stream object (readable, writable, duplex streams). Pipe' },
        { id: 2, title: 'Using Promise and async/await with Stream API' },
        { id: 3, title: 'Conceptual role of Stream in Node.js (stdin, stdout, fs, http)' },
      ]
    },
    {
      id: 3,
      subtopic: 'Multithreading, Clusters',
      questions: [
        { id: 0, title: 'The child_process module' },
        { id: 1, title: 'The worker_threads module' },
        { id: 2, title: 'The cluster module' },
        { id: 3, title: 'Process manager pm2' },
      ]
    },
    {
      id: 4,
      subtopic: 'API Documentation with Swagger',
      questions: [
        { id: 0, title: 'Documenting our backend application for frontend developers' },
        { id: 1, title: 'OpenAPI 3.0 / Swagger' },
        { id: 2, title: 'Swagger: Setup and run' },
      ]
    },
    {
      id: 5,
      subtopic: 'Introduction to Express.js',
      questions: [
        { id: 0, title: 'Introduction to the framework and its features. Familiarization with the documentation' },
        { id: 1, title: 'Express.js framework and why it\'s popular' },
        { id: 2, title: 'Setting up Express.js. Routing, serving static files, middleware concept, parsing Content' },
        { id: 3, title: 'MVC and data templating on the server' },
        { id: 4, title: 'Controllers, models, views, services' },
        { id: 5, title: 'Data validation and issues without it' },
        { id: 6, title: 'Data validation tools' },
        { id: 7, title: 'Best practices for security and performance' },
        { id: 8, title: 'Health checks and graceful shutdown' },
        { id: 9, title: 'Assigning an individual task for developing a custom API service' },
      ]
    },
    {
      id: 6,
      subtopic: 'Introduction to NestJS',
      questions: [
        { id: 0, title: 'Introduction to the framework and its features. Familiarization with the documentation' },
        { id: 1, title: 'Controllers, @Controller decorator, controller HTTP methods decorators' },
        { id: 2, title: 'Using @Query, @Body, @Req, @Res, @Ip, @Headers, @HostParams decorators for controllers' },
        { id: 3, title: 'Understand the concept of Dependency Injection (DI), providers (simple providers, custom providers, asynchronous providers), and different methods of dependency injection' },
        { id: 4, title: 'Learn the process of creating custom providers, including the use of useValue, useClass, and useFactory, as well as how to use string tokens for providers' },
        { id: 5, title: 'Learn the process of creating asynchronous providers, understand what they are and what are its use cases. Study the concept of DI and the IoC container (you can follow the links inside the article or find explanations of DI and IoC elsewhere)' },
        { id: 6, title: 'Study the parameters of the @Module decorator, the concept of global modules, how to work with DI within a module and an application, and how to export dependencies from a module' },
        { id: 7, title: `Learn the purpose, definition, and application of the following:
                          Middleware https://docs.nestjs.com/middleware
                          Exception Filter https://docs.nestjs.com/exception-filters
                          Pipe https://docs.nestjs.com/pipes (learn additionally about validation of DTOs)
                          Guard https://docs.nestjs.com/guards (learn additionally about Passport.js)
                          Interceptor https://docs.nestjs.com/interceptors
                          Custom Decorators https://docs.nestjs.com/custom-decorators` },
        { id: 8, title: 'Request/response lifecycle (learn the sequence of calls for different application components to process request/response)' },
        { id: 9, title: 'Learn how to create dynamic modules' },
        { id: 10, title: 'Get familiar with the concept and usage of Lazy-loading Modules' },
        { id: 11, title: 'Learn what Circular Dependencies are and ways to resolve them. One solution is architectural (not mentioned in the documentation)' },
        { id: 12, title: 'Study Lifecycle events and how they can be useful' },
        { id: 13, title: 'Learn about accessing environmental variables using Configuration Module and with process object within NestJS application' },
      ]
    }
  ],
};

export const topicWebDevelopment: Topic = {
  id: 1,
  topic: 'Web Development & Internet Basics',
  content: [
    {
      id: 0,
      subtopic: 'Computer Networks, Internet Operation, and Protocols',
      questions: [
        { id: 0, title: 'Explaing the concept of “Internet” and “Web”' },
        { id: 1, title: 'Basic explanation of computer network topologies' },
        { id: 2, title: 'Standards and organization of computer networks' },
        { id: 3, title: '7 layers of the OSI model (protocols and meaning of eact level)' },
        { id: 4, title: '4 layers of the TCP/IP model (protocols and meaning of eact level)' },
        { id: 5, title: 'Main differences between TCP and UDP' },
      ]
    },
    {
      id: 1,
      subtopic: 'HTTP Module and First Web Server on Node.js',
      questions: [
        { id: 0, title: 'HTTP protocol:Basic explanation of what it is used for' },
        { id: 1, title: 'Request/Response structures' },
        { id: 2, title: 'Groups of headers' },
        { id: 3, title: 'Status codes' },
        { id: 4, title: 'HTTP Methods' },
        { id: 5, title: 'IP addresses, MAC addresses, and ports. 127.0.0.1' },
        { id: 6, title: 'Basic web server on Node.js' },
        { id: 7, title: 'Request and response objects (how can they be used within Node.js server application, what data do they store)' },
        { id: 8, title: 'Making HTTP requests on the Node.js side' },
        { id: 9, title: 'HTTP/HTTPS, SSL/TLS' },
      ] 
    },
    {
      id: 2,
      subtopic: 'REST API',
      questions: [
        { id: 0, title: 'Learn what "static web server" is and what it\'s used for' },
        { id: 1, title: 'Learn client-server communication model, role of server and role of client' },
        { id: 2, title: 'Creating a REST API server, 6 main requirements to RESTFul servers' },
        { id: 3, title: 'Learn the way how client requests are routed within RESTful API server applications' },
        { id: 4, title: 'GET, POST, PUT, DELETE, PATCH methods and their meaning in REST' },
        { id: 5, title: 'HTTP response status codes (groups of codes 1XX, 2XX, 3XX, 4XX, 5XX and their meanings)' },
        { id: 6, title: 'HTTP methods HEAD, CONNECT, OPTIONS, TRACE' },
        { id: 7, title: 'HTTP clients: Postman and Insomnia (what they are, use cases)' },
      ]
    },
    {
      id: 3,
      subtopic: 'Data Caching',
      questions: [
        { id: 0, title: 'Caching basics:What is Cache and Caching?' },
        { id: 1, title: 'What is CDN and it\'s use cases?' },
        { id: 2, title: 'What is browser caching and edge caching?' },
        { id: 3, title: 'What are key-value DBs (stores) and why are they needed' },
        { id: 4, title: 'Running Redis with docker-compose' },
        { id: 5, title: 'Connecting to Redis with a driver' },
        { id: 6, title: 'Comparing query speeds in PostgreSQL and Redis' },
      ]
    },
    {
      id: 4,
      subtopic: 'Web Sockets, Polling, Long Polling, Server-Sent Events',
      questions: [
        { id: 0, title: 'Problems with one-way communication between the client and server' },
        { id: 1, title: 'Polling, long polling' },
        { id: 2, title: 'Introduction to web-sockets' },
        { id: 3, title: 'Comparison - WS vs. WSS' },
        { id: 4, title: 'Socket.io library' },
        { id: 5, title: 'Server-sent events' },
      ]
    },
    {
      id: 5,
      subtopic: 'Unix System History',
      questions: [
        { id: 0, title: 'Basics of Unix commands' },
        { id: 1, title: 'Users in Unix' },
        { id: 2, title: 'Permissions in Unix' },
        { id: 3, title: 'Unix directory system' },
      ]
    },
    {
      id: 6,
      subtopic: 'Authorization and Authentication',
      questions: [
        { id: 0, title: 'Difference between "authentication," "authorization," and "identification":What is Identification?' },
        { id: 1, title: 'What is Authentication?' },
        { id: 2, title: 'What is Authorization?' },
        { id: 3, title: 'Explain the flow of these 3 phases going one after another and the differences between these phases' },
        { id: 4, title: 'JWT & JWT implementation:What is JWT?' },
        { id: 5, title: 'What are access and refresh tokens?' },
        { id: 6, title: 'How the tokens are refreshed using refresh token?' },
        { id: 7, title: 'What is the structure of JWT tokens?' },
        { id: 8, title: 'Authentication methods: session-based, two-factor, passwordless, SSO' },
        { id: 9, title: 'Writing the first authentication on Node.js' },
        { id: 10, title: 'JSON Web Token' },
        { id: 11, title: 'The crypto module' },
        { id: 12, title: 'Passport.js package' },
      ]
    },
    {
      id: 7,
      subtopic: 'HTTPS Server on Node.js. Production Web Server Features',
      questions: [
        { id: 0, title: 'Node.js http2 module and openssl' },
        { id: 1, title: 'Nginx: tasks it solves' },
        { id: 2, title: 'Nginx: Setup, static file serving, reverse proxying' },
        { id: 3, title: 'Nginx: Starting and configuring' },
        { id: 4, title: 'Nginx: Load balancing requests, load balancing algorithms' },
      ]
    },
  ],
};

export const topicDatabases: Topic = {
  id: 2,
  topic: 'Databases',
  content: [
    {
      id: 0,
      subtopic: 'Databases. Introduction',
      questions: [
        { id: 0, title: 'Databases classification (relational, non-relational (groups of non-relational DBs)' },
        { id: 1, title: 'Relational databases (RDBMS, tables, columns (table attributes, records (tables rows))' },
        { id: 2, title: 'SQL query language (basic explanation)' },
      ]
    },
    {
      id: 1,
      subtopic: 'Database driver (pg, JDBC)',
      questions: [
        { id: 0, title: 'What is it? (Database driver (pg, JDBC))' },
        { id: 1, title: 'Use cases (Database driver (pg, JDBC))' },
      ]
    },
    {
      id: 2,
      subtopic: 'SQL injection',
      questions: [
        { id: 0, title: 'What is SQL injection?' },
        { id: 1, title: 'How to prevent SQL injections within your code?' },
        { id: 2, title: 'SQL Databases (relational databases) (PostgreSQL)' },
      ]
    },
    {
      id: 3,
      subtopic: 'SELECT command basics',
      questions: [
        { id: 0, title: 'What SELECT query operator is used for?' },
        { id: 1, title: 'How to select all rows, several rows from table?' },
        { id: 2, title: 'What FROM command is used for with SELECT query?' },
        { id: 3, title: 'What WHERE command is used for with SELECT query?' },
        { id: 4, title: 'What are basic filtering clause operators in SQL?' },
        { id: 5, title: 'What DISTICT command is used for with SELECT query?' },
        { id: 6, title: 'What LIMIT and OFFSET commands are used for with SELECT query?' },
        { id: 7, title: 'What ORDER BY command is used for with SELECT query?' },
      ]
    },
    {
      id: 4,
      subtopic: 'JOIN command basics',
      questions: [
        { id: 0, title: 'What joins are used for?' },
        { id: 1, title: 'How does INNER JOIN work?' },
        { id: 2, title: 'How does LEFT OUTER JOIN work?' },
        { id: 3, title: 'How does RIGHT OUTER JOIN work?' },
        { id: 4, title: 'How does FULL OUTER JOIN work?' },
        { id: 5, title: 'How does CROSS JOIN work?' },
        { id: 6, title: 'What is the syntax of using joins within queries and how ON keyword is used in them?' },
        { id: 7, title: 'What are aliases and how to use AS keyword?' },
        { id: 8, title: 'Explain why JOIN can be used NOT ONLY TO CONNECT FOREIGN KEYS fields?' },
      ]
    },
    {
      id: 5,
      subtopic: 'SQL commands groups, DML',
      questions: [
        { id: 0, title: 'What are DML, DDL, DCL and TCL?' },
        { id: 1, title: 'What is INSERT operator, what it\'s used for and what is it\'s syntax?' },
        { id: 2, title: 'What is UPDATE operator, what it\'s used for and what is it\'s syntax?' },
        { id: 3, title: 'What is DELETE operator, what it\'s used for and what is it\'s syntax?' },
      ]
    },
    {
      id: 6,
      subtopic: 'DDL',
      questions: [
        { id: 0, title: 'What database objects exist (tables, views, materialized views, functions, procedures, cursors, triggers, constraints, roles)?' },
        { id: 1, title: 'What is CREATE operator, what it\'s used for and what is it\'s syntax?' },
        { id: 2, title: 'What is ALTER operator, what it\'s used for and what is it\'s syntax?' },
        { id: 3, title: 'What is DROP operator, what it\'s used for and what is it\'s syntax?' },
      ]
    },
    {
      id: 7,
      subtopic: 'Aggregate functions',
      questions: [
        { id: 0, title: 'What are aggregate functions, what they are used for and what are their use cases?' },
        { id: 1, title: 'What is GROUP BY, what are it\'s limitations, use cases and it\'s syntax?' },
        { id: 2, title: 'What are SUM(), COUNT(), MIN(), MAX(), AVG(), json_agg(), json_arrayagg() functions, what are theirs syntax and what are their use cases?' },
      ]
    },
    {
      id: 8,
      subtopic: 'Integrity Constraints (Tables Constraints)',
      questions: [
        { id: 0, title: 'What are constraints and what they are applied to?' },
        { id: 1, title: 'What is data type constraint?' },
        { id: 2, title: 'What is foreign key constraint?' },
        { id: 3, title: 'What is primary key constraint?' },
        { id: 4, title: 'What is NOT NULL constraint?' },
        { id: 5, title: 'What is DEFAULT constraint?' },
        { id: 6, title: 'What is UNIQUE constraint?' },
        { id: 7, title: 'What is CHECK constraint?' },
      ]
    },
    {
      id: 9,
      subtopic: 'Database design',
      questions: [
        { id: 0, title: 'Explain one-to-one, one-to-many, many-to-many connections between tables. Provide examples.' },
        { id: 1, title: 'Database Indexing' },
      ]
    },
    {
      id: 10,
      subtopic: 'Transactions',
      questions: [
        { id: 0, title: 'What are transactions?' },
        { id: 1, title: 'What are BEGIN, ROLLBACK, COMMIT, CHECKPOINT commands are used for in SQL?' },
        { id: 2, title: 'What are ACID? Explain each principle.' },
        { id: 3, title: 'What 4 transaction isolation levels exist and what problems do they solve?' },
      ]
    },
    {
      id: 11,
      subtopic: 'Data normalization forms',
      questions: [
        { id: 0, title: 'What is normalization?' },
        { id: 1, title: 'How many normal forms exist?' },
        { id: 2, title: 'What is the 1NF, 2NF, 3NF?' },
        { id: 3, title: 'What are primary and foreign key and what are their roles in normalization?' },
      ]
    },
    {
      id: 12,
      subtopic: 'SQL Data Types',
      questions: [
        { id: 0, title: 'PostgreSQL, JSON, JSONB' },
        { id: 1, title: 'What common Data Types exist in relational databases?' },
        { id: 2, title: 'What types exist in PostgreSQL?' },
      ]
    },
    {
      id: 13,
      subtopic: 'CAP, ACID, BASE, Sharding, Replication',
      questions: [
        { id: 0, title: 'What is CAP, what does it stand for? Explain meaning of each rule.' },
        { id: 1, title: 'What is ACID , what does it stand for? Explain meaning of each rule.' },
        { id: 2, title: 'What is BASE, what does it stand for? Explain meaning of each rule.' },
        { id: 3, title: 'What is sharding (horizontal and vertical ones)?' },
        { id: 4, title: 'What is replication?' },
        { id: 5, title: 'What is partitioning?' },
      ]
    },
    {
      id: 14,
      subtopic: 'NoSQL Databases (non-relational databases) (MongoDB)',
      questions: [
        { id: 0, title: 'Document oriented databases (how data is stored, what are collections, what are documents)' },
        { id: 1, title: 'Installing and syntax of MongoDB' },
        { id: 2, title: 'MongoDB driver' },
        { id: 3, title: 'Aggregation pipelines' },
      ]
    },
    {
      id: 15,
      subtopic: 'ORM and ODM Libraries',
      questions: [
        { id: 0, title: 'Difference between ODM and ORM' },
        { id: 1, title: 'ORM: Sequelize, TypeORM, Prisma' },
        { id: 2, title: 'ODM: Mongoose' },
        { id: 3, title: 'Models, queries, aggregations' },
        { id: 4, title: 'Migrations / Seeds' },
        { id: 5, title: 'Migrating application data to the database' },
      ]
    },
    {
      id: 16,
      subtopic: 'Search Engines',
      questions: [
        { id: 0, title: 'Database problems when working with large amounts of data' },
        { id: 1, title: 'Elasticsearch tools' },
        { id: 2, title: 'Running and setting up Elasticsearch' },
        { id: 3, title: 'Elasticsearch: queries, indexes, filters' },
      ]
    },
  ],
};

export const topicDevOps = {
  id: 3,
  topic: 'DevOps',
  content: [
    {
      id: 0,
      subtopic: 'Introduction to Containerization, Docker, docker-compose',
      questions: [
        { id: 0, title: 'Installing and setting up Docker' },
        { id: 1, title: 'Packaging our application in docker-compose' },
        { id: 2, title: 'Running a database in docker-compose' },
        { id: 3, title: 'Connecting a database to our Express app' },
        { id: 4, title: 'Setting up a GUI for the database' },
      ]
    },
    {
      id: 1,
      subtopic: 'Monitoring and Log Requests',
      questions: [
        { id: 0, title: 'Why you need to monitor application logs' },
        { id: 1, title: 'Building a simple logger' },
        { id: 2, title: 'Analyzing Nginx logs with GoAccess tool' },
        { id: 3, title: 'Logging tools in Node.js - Loggly/Winston/Morgan' },
        { id: 4, title: 'Logging services - CatchJS and Sentry.io' },
      ]
    },
    {
      id: 2,
      subtopic: 'Deployment',
      questions: [
        { id: 0, title: 'How to deploy an app to the cloud?' },
        { id: 1, title: 'Cloud providers: AWS, GCP, DigitalOcean, GitHub, Heroku' },
      ]
    },
    {
      id: 3,
      subtopic: 'Clouds (AWS)',
      questions: [
        { id: 0, title: 'What are clouds? Explain cloud computations concept.' },
        { id: 1, title: 'Clouds vs. On-Premise' },
        { id: 2, title: 'AWS Regions and Availability Zones' },
        { id: 3, title: 'AWS ARN format' },
        { id: 4, title: 'AWS services (use cases, basic configuration options)' },
        { id: 5, title: 'AWS EC2' },
        { id: 6, title: 'AWS ECS' },
        { id: 7, title: 'AWS ELB + AWS ASG' },
        { id: 8, title: 'AWS RDS, AWS Aurora' },
        { id: 9, title: 'AWS Route 53' },
        { id: 10, title: 'AWS IAM' },
        { id: 11, title: 'AWS CloudWatch' },
        { id: 12, title: 'AWS Cognito' },
        { id: 13, title: 'AWS S3' },
        { id: 14, title: 'AWS SNS' },
        { id: 15, title: 'AWS SQS' },
        { id: 16, title: 'AWS API Gateway' },
        { id: 17, title: 'AWS Lambda' },
        { id: 18, title: 'AWS DynamoDB' },
        { id: 19, title: 'AWS CloudFront' },
        { id: 20, title: 'AWS CLI, CDK, SDK (differences, use cases)' },
      ]
    },
  ],
};

export const topicArchitecture: Topic = {
  id: 4,
  topic: 'Architecture',
  content: [
    {
      id: 0,
      subtopic: 'Basics',
      questions: [
        { id: 0, title: 'What are microservices?' },
        { id: 1, title: 'Advantages and disadvantages of microservices architecture' },
      ]
    },
    {
      id: 1,
      subtopic: 'Communication',
      questions: [
        { id: 0, title: 'Synchronous communication (use cases, pitfalls, tools)' },
        { id: 1, title: 'Asynchronous communication (use cases, pitfalls, tools). Message brockers concept' },
        { id: 2, title: 'Practical implementation of sync./async. communication using NestJS & Express.js' },
        { id: 3, title: 'Types of brokers: NATS/Kafka/RabbitMQ/Redis as MQ' },
        { id: 4, title: 'RabbitMQ feauters' },
      ]
    },
    {
      id: 2,
      subtopic: 'Distributerd transactions',
      questions: [
        { id: 0, title: 'Orchestration approach' },
        { id: 1, title: 'Choreography approach' },
        { id: 2, title: 'Saga pattern' },
      ]
    }
  ],
};

export const topicTypescript: Topic = {
  id: 5,
  topic: 'Typescript',
  content: [
    {
      id: 0,
      subtopic: 'Basics',
      questions: [
        { id: 0, title: 'What is TypeScript?' },
        { id: 1, title: 'Benefits of using TypeScript over using JavaScript.' },
        { id: 2, title: 'Importance of usage in commercial development and working within development teams.' },
        { id: 3, title: "Type narrowing"},
        { id: 4, title: "Creating types from types (generics, keyof, typeof, mapped types)"},
        { id: 5, title: "Utility types (Awaited, Partial, Pick, Omit, Readonly, Required, Record, Exclude)"}
      ]
    },
    {
      id: 1,
      subtopic: 'Types',
      questions: [
        { id: 0, title: 'Primitives (string, boolean, number)' },
        { id: 1, title: 'any' },
        { id: 2, title: 'types' },
        { id: 3, title: 'interfaces' },
        { id: 4, title: 'unknown' },
        { id: 5, title: 'never' },
        { id: 6, title: 'void' },
      ]
    },
  ],
};

export const topicTesting: Topic = {
  id: 6,
  topic: 'Testing',
  content: [
    {
      id: 0,
      subtopic: 'Basics',
      questions: [
        { id: 0, title: 'Stress testing tools: artillery / loadtest / autocannon, JMeter, unix ab' },
        { id: 1, title: 'Testing our application for fault tolerance on a VPS server' },
        { id: 2, title: 'Testing basics' },
        { id: 3, title: 'Types of tests' },
        { id: 4, title: 'Unit testing' },
        { id: 5, title: 'Chai, Mocha, Sinon' },
        { id: 6, title: 'Jest, integration testing' },
      ],
    },
  ]
};

export const topicCommercialDevelopment: Topic = {
  id: 7,
  topic: 'Commercial development / Miscellaneous',
  content: [
    {
      id: 0,
      subtopic: 'Teamwork and Writing Understandable Code',
      questions: [
        { id: 0, title: 'Code quality control with ESLint/Prettier/JSHint' },
        { id: 1, title: 'Code review process' },
        { id: 2, title: 'Git Flow approach' },
        { id: 3, title: 'Git hooks and husky.js' },
        { id: 4, title: 'Annotations' },
      ],
    },
    {
      id: 1,
      subtopic: 'CodeGen Tools',
      questions: [
        { id: 0, title: 'CodeGen use cases' },
        { id: 1, title: 'MCP servers' },
        { id: 2, title: 'Basic prompt engineering' },
        { id: 3, title: 'Using Context' },
        { id: 4, title: 'Reviewing and Auditing Generated Code' },
        { id: 5, title: 'Identifying and Eliminating Codegen Errors' },
        { id: 6, title: 'Establishing a \'Human-in-the-Loop\' Workflow' },
      ],
    },
  ],
};