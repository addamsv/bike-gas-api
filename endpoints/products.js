"use strict";

function productGetController(action, req) {
    switch (action) {
        case "findAll": {
            const resData = findAll("Products");
            const JSON_FIELDS = ['Author', 'Narrated', 'Translator', 'Genres', 'blocks'];

            if (resData && Array.isArray(resData.data)) {
                resData.data = resData.data.map((item) => {
                    if (!item || typeof item !== 'object') return item;

                    const parsedItem = { ...item };

                    JSON_FIELDS.forEach((field) => {
                        const value = parsedItem[field];

                        if (typeof value === 'string' && value.trim() !== '') {
                            try {
                                const parsed = JSON.parse(value);
                                parsedItem[field] = Array.isArray(parsed) ? parsed.filter(Boolean) : parsed;
                            } catch (e) {
                                parsedItem[field] = [];
                            }
                        } else if (!Array.isArray(value)) {
                            parsedItem[field] = [];
                        }
                    });

                    return parsedItem;
                });
            }

            return resData;
        }
        case "findById": {
            const { productID } = req.parameter;

            if (!productID) {
                throw new RetError(401, "product ID is missed");
            }

            return {
                // params: req?.parameters,
                // products: findById(productID, "Products")
                ...findById(productID, "Products")
            };
        }
        default: {
            throw new RetError(401, "something goes wrong (usr get def)");
        }
    }
}

function productPostController(action, req) {
    switch (action) {
        /**     findByProductId
         * Authentication required
         * see tests
         * body: { "authorization": "{Basic xfgsSSfgs==} || {Bearer sdfgFWX.zxxEEs.dfsdf=}", ...params} }
         */
        case "findByProductId": {
            try {
                // isAuth & role == "ROLE_ADMIN"
                const productWithAdminRightData = isAuth(req);

                if (!productWithAdminRightData.isSuccess) {
                    throw new RetError(403, "access denied");
                }

                const body = JSON.parse(req.postData.contents);

                if (!body?.ID) {
                    throw new RetError(401, "ID in BODY failed");
                }

                return findById(body.ID, "Products");
            }
            catch (e) {
                throw new RetError(401, "err: " + e);
            }
        }

        /**       create
         * Authentication required
         * see tests
         * body: { "authorization": "{Basic xfgsSSfgs==} || {Bearer sdfgFWX.zxxEEs.dfsdf=}", ...params} }
         */
        case "create": {
            try {
                // isAuth & role == "ROLE_ADMIN"
                const productWithAdminRightData = isAuth(req);

                if (!productWithAdminRightData.isSuccess) {
                    throw new RetError(HttpStatus.FORBIDDEN, "access denied");
                }

                const body = JSON.parse(req.postData.contents);

                if (!body?.data) {
                    throw new RetError(HttpStatus.BAD_REQUEST, "data in a BODY does not exist. failed");
                }

                const data = JSON.parse(body.data);

                return create(data, "Products");
            }
            catch (e) {
                throw new RetError(401, "err: " + e);
            }
        }
        case "deleteById": {
            const { productID } = req.parameter;

            if (!productID) {
                throw new RetError(401, "product ID failed");
            }

            return deleteById(productID, "Products");
        }
        case "updateById": {
            const { productID, ...item } = JSON.parse(req.postData.contents);

            if (!productID) {
                throw new RetError(401, "product ID failed");
            }

            return updateById(productID, "Products", item);
        }
        default: {
            throw new Error("something goes wrong (usr pst def)");
        }
    }
}

if (typeof module !== 'undefined') {
    module.exports = {
        productPostController,
        productGetController
    };
}
