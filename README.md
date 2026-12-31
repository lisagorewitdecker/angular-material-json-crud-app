# Lisa Angular Material JSON CRUD APP

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 15.0.1 and [JSON Server](https://www.npmjs.com/package/json-server).

## Development server
Install the project dependencies from the project folder with `npm install`.

Run the API from the project folder with `npm run api`. It serves the employee records at `http://localhost:3000/employees` and assigns each new employee the lowest unused positive numeric ID, reusing deleted IDs to keep the sequence continuous. Do not start a separate globally installed JSON Server; its default ID behavior may use random text IDs.

In a second terminal, run `npm start` to open the app at `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

Keep both the API and Angular development server running while using the app to create, read, update, or delete employees.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
