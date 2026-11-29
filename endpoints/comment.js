"use strict";

function commentGetController(reqData) {
    /** service */
    if (!reqData.id) {
        throw new Error("product ID in comments request is missed");
    }

    const res = getAllByHeaderName(reqData.id, "product_id", "Comments");

    return res;
}

/**       create
 * Authentication required
 * see tests
 * body: { "authorization": "{Basic xfgsSSfgs==} || {Bearer sdfgFWX.zxxEEs.dfsdf=}", ...params} }
 */
function commentPostController(action, req) {
    switch (action) {

        case "create": {
            try {
                isAuth(req);

                const body = JSON.parse(req.postData.contents);

                if (!body?.data) {
                    throw new Error("data in BODY failed");
                }

                const data = JSON.parse(body.data);

                const returnData = create(data, "Comments");

                sendEmail("comment " + returnData.data?.product_id + "by user: " + returnData.
                    data?.owner, returnData.data?.text);

                return returnData;
            }
            catch (e) {
                throw new RetError(401, e.message);
            }
        }
        case "deleteById": {
            const { commentID } = req.parameter;

            if (!commentID) {
                throw new RetError(401, "comment ID failed");
            }

            return deleteById(commentID, "Comments");
        }
        case "updateById": {
            // const {commentID} = req.parameter;
            const { commentID, ...item } = JSON.parse(req.postData.contents);

            if (!commentID) {
                throw new RetError(401, "comment ID failed");
            }

            return updateById(commentID, "Comments", item);
        }
        default: {
            throw new Error("something goes wrong (usr pst def)");
        }
    }
}

if (typeof module !== 'undefined') {
    module.exports = {
        commentGetController,
        commentPostController
    };
}