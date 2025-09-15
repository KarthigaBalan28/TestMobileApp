/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "AppLinkStatus", "objectService" : "IDVOnboarding"};

    var setterFunctions = {
        uuid: function(val, state) {
            context["field"] = "uuid";
            context["metadata"] = (objectMetadata ? objectMetadata["uuid"] : null);
            state['uuid'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        appStatus: function(val, state) {
            context["field"] = "appStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["appStatus"] : null);
            state['appStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function AppLinkStatus(defaultValues) {
        var privateState = {};
        context["field"] = "uuid";
        context["metadata"] = (objectMetadata ? objectMetadata["uuid"] : null);
        privateState.uuid = defaultValues ?
            (defaultValues["uuid"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["uuid"], context) :
                null) :
            null;

        context["field"] = "appStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["appStatus"] : null);
        privateState.appStatus = defaultValues ?
            (defaultValues["appStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["appStatus"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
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
            "appStatus": {
                get: function() {
                    context["field"] = "appStatus";
                    context["metadata"] = (objectMetadata ? objectMetadata["appStatus"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.appStatus, context);
                },
                set: function(val) {
                    setterFunctions['appStatus'].call(this, val, privateState);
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
            privateState.uuid = value ? (value["uuid"] ? value["uuid"] : null) : null;
            privateState.appStatus = value ? (value["appStatus"] ? value["appStatus"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(AppLinkStatus);

    //Create new class level validator object
    BaseModel.Validator.call(AppLinkStatus);

    var registerValidatorBackup = AppLinkStatus.registerValidator;

    AppLinkStatus.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(AppLinkStatus.isValid(this, propName, val)) {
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
    //For Operation 'getStatus' with service id 'getAppLinkStatus7460'
     AppLinkStatus.getStatus = function(params, onCompletion){
        return AppLinkStatus.customVerb('getStatus', params, onCompletion);
     };

    var relations = [];

    AppLinkStatus.relations = relations;

    AppLinkStatus.prototype.isValid = function() {
        return AppLinkStatus.isValid(this);
    };

    AppLinkStatus.prototype.objModelName = "AppLinkStatus";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    AppLinkStatus.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("IDVOnboarding", "AppLinkStatus", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    AppLinkStatus.clone = function(objectToClone) {
        var clonedObj = new AppLinkStatus();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return AppLinkStatus;
});