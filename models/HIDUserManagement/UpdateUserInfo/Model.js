/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "UpdateUserInfo", "objectService" : "HIDUserManagement"};

    var setterFunctions = {
        userName: function(val, state) {
            context["field"] = "userName";
            context["metadata"] = (objectMetadata ? objectMetadata["userName"] : null);
            state['userName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        mobileNumber: function(val, state) {
            context["field"] = "mobileNumber";
            context["metadata"] = (objectMetadata ? objectMetadata["mobileNumber"] : null);
            state['mobileNumber'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function UpdateUserInfo(defaultValues) {
        var privateState = {};
        context["field"] = "userName";
        context["metadata"] = (objectMetadata ? objectMetadata["userName"] : null);
        privateState.userName = defaultValues ?
            (defaultValues["userName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userName"], context) :
                null) :
            null;

        context["field"] = "mobileNumber";
        context["metadata"] = (objectMetadata ? objectMetadata["mobileNumber"] : null);
        privateState.mobileNumber = defaultValues ?
            (defaultValues["mobileNumber"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["mobileNumber"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "userName": {
                get: function() {
                    context["field"] = "userName";
                    context["metadata"] = (objectMetadata ? objectMetadata["userName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userName, context);
                },
                set: function(val) {
                    setterFunctions['userName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "mobileNumber": {
                get: function() {
                    context["field"] = "mobileNumber";
                    context["metadata"] = (objectMetadata ? objectMetadata["mobileNumber"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.mobileNumber, context);
                },
                set: function(val) {
                    setterFunctions['mobileNumber'].call(this, val, privateState);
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
            privateState.userName = value ? (value["userName"] ? value["userName"] : null) : null;
            privateState.mobileNumber = value ? (value["mobileNumber"] ? value["mobileNumber"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(UpdateUserInfo);

    //Create new class level validator object
    BaseModel.Validator.call(UpdateUserInfo);

    var registerValidatorBackup = UpdateUserInfo.registerValidator;

    UpdateUserInfo.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(UpdateUserInfo.isValid(this, propName, val)) {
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
    //For Operation 'updateUserMobile' with service id 'UpdateUserMobileNo1641'
     UpdateUserInfo.updateUserMobile = function(params, onCompletion){
        return UpdateUserInfo.customVerb('updateUserMobile', params, onCompletion);
     };

    var relations = [];

    UpdateUserInfo.relations = relations;

    UpdateUserInfo.prototype.isValid = function() {
        return UpdateUserInfo.isValid(this);
    };

    UpdateUserInfo.prototype.objModelName = "UpdateUserInfo";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    UpdateUserInfo.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("HIDUserManagement", "UpdateUserInfo", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    UpdateUserInfo.clone = function(objectToClone) {
        var clonedObj = new UpdateUserInfo();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return UpdateUserInfo;
});