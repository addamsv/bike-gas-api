"use strict";

const ENV = {
    IS_TEST_MODE: true,
    USERS_COLLECTION_NAME: "Users",
    EMAIL: "swares@mail.ru",
    IMG_GGL_BASE_URL: "https://lh3.googleusercontent.com/d/",
    IMG_FOLDER_ID: "1BsLT0btyuIuw2zF3ms3wlYdectEqb-qT",
    BASIC_OAUTH: PropertiesService?.getScriptProperties()?.getProperty("BASIC_OAUTH"),
    SECRET_KEY: PropertiesService?.getScriptProperties()?.getProperty("SECRET_KEY")
}

const HttpStatus = {
    OK: 200,

    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    METHOD_NOT_ALLOWED: 405,
    NOT_ACCEPTABLE: 406,
}

if (typeof module !== 'undefined') { module.exports = { ENV, HttpStatus }; }

