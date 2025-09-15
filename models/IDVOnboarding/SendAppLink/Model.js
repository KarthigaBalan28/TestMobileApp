/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "SendAppLink", "objectService" : "IDVOnboarding"};

    var setterFunctions = {
        access_key: function(val, state) {
            context["field"] = "access_key";
            context["metadata"] = (objectMetadata ? objectMetadata["access_key"] : null);
            state['access_key'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        account_id: function(val, state) {
            context["field"] = "account_id";
            context["metadata"] = (objectMetadata ? objectMetadata["account_id"] : null);
            state['account_id'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        client_key: function(val, state) {
            context["field"] = "client_key";
            context["metadata"] = (objectMetadata ? objectMetadata["client_key"] : null);
            state['client_key'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        contact: function(val, state) {
            context["field"] = "contact";
            context["metadata"] = (objectMetadata ? objectMetadata["contact"] : null);
            state['contact'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        error: function(val, state) {
            context["field"] = "error";
            context["metadata"] = (objectMetadata ? objectMetadata["error"] : null);
            state['error'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        information_type: function(val, state) {
            context["field"] = "information_type";
            context["metadata"] = (objectMetadata ? objectMetadata["information_type"] : null);
            state['information_type'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        message: function(val, state) {
            context["field"] = "message";
            context["metadata"] = (objectMetadata ? objectMetadata["message"] : null);
            state['message'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        profile_id: function(val, state) {
            context["field"] = "profile_id";
            context["metadata"] = (objectMetadata ? objectMetadata["profile_id"] : null);
            state['profile_id'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        status: function(val, state) {
            context["field"] = "status";
            context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
            state['status'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userId: function(val, state) {
            context["field"] = "userId";
            context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
            state['userId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        uuid: function(val, state) {
            context["field"] = "uuid";
            context["metadata"] = (objectMetadata ? objectMetadata["uuid"] : null);
            state['uuid'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function SendAppLink(defaultValues) {
        var privateState = {};
        context["field"] = "access_key";
        context["metadata"] = (objectMetadata ? objectMetadata["access_key"] : null);
        privateState.access_key = defaultValues ?
            (defaultValues["access_key"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["access_key"], context) :
                null) :
            null;

        context["field"] = "account_id";
        context["metadata"] = (objectMetadata ? objectMetadata["account_id"] : null);
        privateState.account_id = defaultValues ?
            (defaultValues["account_id"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["account_id"], context) :
                null) :
            null;

        context["field"] = "client_key";
        context["metadata"] = (objectMetadata ? objectMetadata["client_key"] : null);
        privateState.client_key = defaultValues ?
            (defaultValues["client_key"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["client_key"], context) :
                null) :
            null;

        context["field"] = "contact";
        context["metadata"] = (objectMetadata ? objectMetadata["contact"] : null);
        privateState.contact = defaultValues ?
            (defaultValues["contact"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["contact"], context) :
                null) :
            null;

        context["field"] = "error";
        context["metadata"] = (objectMetadata ? objectMetadata["error"] : null);
        privateState.error = defaultValues ?
            (defaultValues["error"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["error"], context) :
                null) :
            null;

        context["field"] = "information_type";
        context["metadata"] = (objectMetadata ? objectMetadata["information_type"] : null);
        privateState.information_type = defaultValues ?
            (defaultValues["information_type"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["information_type"], context) :
                null) :
            null;

        context["field"] = "message";
        context["metadata"] = (objectMetadata ? objectMetadata["message"] : null);
        privateState.message = defaultValues ?
            (defaultValues["message"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["message"], context) :
                null) :
            null;

        context["field"] = "profile_id";
        context["metadata"] = (objectMetadata ? objectMetadata["profile_id"] : null);
        privateState.profile_id = defaultValues ?
            (defaultValues["profile_id"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["profile_id"], context) :
                null) :
            null;

        context["field"] = "status";
        context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
        privateState.status = defaultValues ?
            (defaultValues["status"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["status"], context) :
                null) :
            null;

        context["field"] = "userId";
        context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
        privateState.userId = defaultValues ?
            (defaultValues["userId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userId"], context) :
                null) :
            null;

        context["field"] = "uuid";
        context["metadata"] = (objectMetadata ? objectMetadata["uuid"] : null);
        privateState.uuid = defaultValues ?
            (defaultValues["uuid"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["uuid"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "access_key": {
                get: function() {
                    context["field"] = "access_key";
                    context["metadata"] = (objectMetadata ? objectMetadata["access_key"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.access_key, context);
                },
                set: function(val) {
                    setterFunctions['access_key'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "account_id": {
                get: function() {
                    context["field"] = "account_id";
                    context["metadata"] = (objectMetadata ? objectMetadata["account_id"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.account_id, context);
                },
                set: function(val) {
                    setterFunctions['account_id'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "client_key": {
                get: function() {
                    context["field"] = "client_key";
                    context["metadata"] = (objectMetadata ? objectMetadata["client_key"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.client_key, context);
                },
                set: function(val) {
                    setterFunctions['client_key'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "contact": {
                get: function() {
                    context["field"] = "contact";
                    context["metadata"] = (objectMetadata ? objectMetadata["contact"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.contact, context);
                },
                set: function(val) {
                    setterFunctions['contact'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "error": {
                get: function() {
                    context["field"] = "error";
                    context["metadata"] = (objectMetadata ? objectMetadata["error"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.error, context);
                },
                set: function(val) {
                    setterFunctions['error'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "information_type": {
                get: function() {
                    context["field"] = "information_type";
                    context["metadata"] = (objectMetadata ? objectMetadata["information_type"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.information_type, context);
                },
                set: function(val) {
                    setterFunctions['information_type'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "message": {
                get: function() {
                    context["field"] = "message";
                    context["metadata"] = (objectMetadata ? objectMetadata["message"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.message, context);
                },
                set: function(val) {
                    setterFunctions['message'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "profile_id": {
                get: function() {
                    context["field"] = "profile_id";
                    context["metadata"] = (objectMetadata ? objectMetadata["profile_id"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.profile_id, context);
                },
                set: function(val) {
                    setterFunctions['profile_id'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "status": {
                get: function() {
                    context["field"] = "status";
                    context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.status, context);
                },
                set: function(val) {
                    setterFunctions['status'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "userId": {
                get: function() {
                    context["field"] = "userId";
                    context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userId, context);
                },
                set: function(val) {
                    setterFunctions['userId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "uuid": {
                get: function() {
                    context["field"] = "uuid";
                    context["metadata"] = (objectMetadata ? objectMetadata["uuid"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.uuid, context);
                },
                set: function(val) {
                    setterFunctions['uuid'].call(this, val, privateState);
                },
                enumerable: true,
            },
        });

        //converts model object to json object.
        this.toJsonInternal = function() {
            return Object.assign({}, privateState);
        };

        //overwrites object state with provided json value in argument.
        this.fromJsonInternal = function(value) {
            privateState.access_key = value ? (value["access_key"] ? value["access_key"] : null) : null;
            privateState.account_id = value ? (value["account_id"] ? value["account_id"] : null) : null;
            privateState.client_key = value ? (value["client_key"] ? value["client_key"] : null) : null;
            privateState.contact = value ? (value["contact"] ? value["contact"] : null) : null;
            privateState.error = value ? (value["error"] ? value["error"] : null) : null;
            privateState.information_type = value ? (value["information_type"] ? value["information_type"] : null) : null;
            privateState.message = value ? (value["message"] ? value["message"] : null) : null;
            privateState.profile_id = value ? (value["profile_id"] ? value["profile_id"] : null) : null;
            privateState.status = value ? (value["status"] ? value["status"] : null) : null;
            privateState.userId = value ? (value["userId"] ? value["userId"] : null) : null;
            privateState.uuid = value ? (value["uuid"] ? value["uuid"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(SendAppLink);

    //Create new class level validator object
    BaseModel.Validator.call(SendAppLink);

    var registerValidatorBackup = SendAppLink.registerValidator;

    SendAppLink.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(SendAppLink.isValid(this, propName, val)) {
                    return setterBackup.apply(null, arguments);
                } else {
                    throw Error("Validation failed for " + propName + " : " + val);
                }
            }
            setterFunctions[arguments[0]].changed = true;
        }
        return registerValidatorBackup.apply(null, arguments);
    }

    //Extending Model for custom operations
    //For Operation 'sendAppLinkViaEmail' with service id 'sendAppLink4265'
     SendAppLink.sendAppLinkViaEmail = function(params, onCompletion){
        return SendAppLink.customVerb('sendAppLinkViaEmail', params, onCompletion);
     };

    //For Operation 'sendAppLinkViaSMS' with service id 'sendAppLink4102'
     SendAppLink.sendAppLinkViaSMS = function(params, onCompletion){
        return SendAppLink.customVerb('sendAppLinkViaSMS', params, onCompletion);
     };

    var relations = [];

    SendAppLink.relations = relations;

    SendAppLink.prototype.isValid = function() {
        return SendAppLink.isValid(this);
    };

    SendAppLink.prototype.objModelName = "SendAppLink";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    SendAppLink.registerProcessors = function(options, successCallback, failureCallback) {

        if(!options) {
            options = {};
        }

        if(options && ((options["preProcessor"] && typeof(options["preProcessor"]) === "function") || !options["preProcessor"])) {
            preProcessorCallback = options["preProcessor"];
        }

        if(options && ((options["postProcessor"] && typeof(options["postProcessor"]) === "function") || !options["postProcessor"])) {
            postProcessorCallback = options["postProcessor"];
        }

        function metaDataSuccess(res) {
            objectMetadata = kony.mvc.util.ProcessorUtils.convertObjectMetadataToFieldMetadataMap(res);
            successCallback();
        }

        function metaDataFailure(err) {
            failureCallback(err);
        }

        kony.mvc.util.ProcessorUtils.getMetadataForObject("IDVOnboarding", "SendAppLink", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    SendAppLink.clone = function(objectToClone) {
        var clonedObj = new SendAppLink();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return SendAppLink;
});