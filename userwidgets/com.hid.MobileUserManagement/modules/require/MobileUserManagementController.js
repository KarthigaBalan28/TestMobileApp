define([`com/hid/MobileUserManagement/UserManagementPresentationController`], function(UserManagementPresentationController) {
const EventEmitter = {
    mandatoryEvent : {
    emit : function(event, eventName, args){
        if(!event){
            throwCustomException(`Configuration Error, ${eventName} is not subscribed`);
            return;
        }
        event.apply(this, args);
    }
    },
    optionalEvent : {
    emit : function(event, eventName,args){
        if(event){
            event.apply(this,args);
        }
    }
    }
};

var sdkConstants = {};
//var isRMSTrans = false;
sdkConstants.ERROR_LENGTH_MIN = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMinLength");
sdkConstants.ERROR_LENGTH_MAX = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMaxLength");
sdkConstants.ERROR_PWD_MIN_NUM = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMinDigits");
sdkConstants.ERROR_PWD_MAX_NUM = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMaxDigits");
sdkConstants.ERROR_PWD_NO_ALPHA = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordOnlyNumbers");
sdkConstants.ERROR_PWD_MIN_ALPHA = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinLetters");
sdkConstants.ERROR_PWD_MAX_ALPHA = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxLetters");
sdkConstants.ERROR_PWD_MIN_UPPER = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinUppercase");
sdkConstants.ERROR_PWD_MAX_UPPER = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxUppercase");
sdkConstants.ERROR_PWD_MIN_LOWER = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinLowercase");
sdkConstants.ERROR_PWD_MAX_LOWER = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxLowercase");  
sdkConstants.ERROR_PWD_MIN_SPL = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinSpecialChars");
sdkConstants.ERROR_PWD_MAX_SPL = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxSpecialChars");
sdkConstants.ERROR_PIN = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin"); 
sdkConstants.EXPIRED_PIN = kony.i18n.getLocalizedString("i18n.hid.mb.activation.expiredPin");
sdkConstants.ERROR_SAME_PIN = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.newPinSameAsOld");
sdkConstants.ERROR_NEW_PWD_NOT_ENTERED = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterNewPin");
sdkConstants.ERROR_CNF_PWD = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.confirmNewPin");
sdkConstants.ERROR_PWD_MATCH = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.newPinSameAsOld");
sdkConstants.ERROR_INVALID_PWD_UPD = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.invalidPin")
sdkConstants.ERROR_INVALID_PIN = kony.i18n.getLocalizedString("i18n.hid.mb.activation.pinEmpty");
sdkConstants.ERROR_PWD_NOT_ENTERED = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterPin");
sdkConstants.ERROR_PWD_NOT_MATCH = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.pinMismatch");

return {
correlationIdUserManagementPrefix : "MGMT-",
correlationId : "",
email : "",
mobile : "",
firstname : "",
lastname : "",
externalId : "",
rmsActionSuccess : true,
rmsActionFailure : false, 
constructor: function(baseConfig, layoutConfig, pspConfig) {        
    this.view.segmentDevices.data = [];
    this.view.flxDeviceExtraOptions.onTouchStart = source => {}
    this.view.flxEditFriendlyName.onTouchStart = source => {}
    this.view.flxPasswordPrompt.onTouchStart = source => {}
    this.view.flxSuccess.onTouchStart = source => {}
    this.view.flxFailure.onTouchStart = source => {}
    this.view.flxLoading = source => {}
    this.view.txtEnterPin.onTouchStart = source =>{
                                 this.view.lblTransferError.setVisibility(false);};
    this.view.nonFinancialWithoutUI.actionSignSuccess = this.actionSignSuccess;
    this.view.nonFinancialWithoutUI.actionSignFailure = this.actionSignFailure;
    this.view.TransactionSigningMobileSDK.onPasswordPrompt = this.pwdPromtCallback;
    this.view.TransactionSigningMobileSDK.signTransactionSuccess = this.SCB_signTransaction;
    this.view.TransactionSigningMobileSDK.signTransactionFailure = this.FCB_signTransaction;
    this.view.btnpinback.onClick = this.btnPinBack_onClick;
    //this.view.TransactionSigningMobileSDK.passwordUpdateSuccess = this.SCB_passwordUpdate;
    //this.view.TransactionSigningMobileSDK.passwordUpdateError = this.FCB_passwordUpdate;
    this.view.TransactionSigningMobileSDK.onNotifyPassword = this.verifyPasswordCallback;
    this.view.btnSuccess.onClick = this.btnSuccess_onClick
    this.view.btnFailure.onClick = this.btnFailure_onClick
    this.view.segmentDevices.onRowClick = this.imgOptionsButtononClick
    //this.view.MobileUserManagement.top = "0%";
    //this.view.TransactionSigningMobileSDK.onUpdatePasswordCB = this.onUpdatePasswordCB;
},

initGettersSetters: function() {
    defineGetter(this, "Username", function() {
    return this._username;
    });
    defineSetter(this, "Username", function(val) {
    if(val === undefined || null){
        throw {
        "type": "CUSTOM",
        "message": kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.usernameRequired")
        };
    }
    this._username = val;
    this.view.TransactionSigningMobileSDK.username = val;
    });
    //isRMSEnabled true or false
    defineGetter(this, "isRMSEnabled", function() {
    kony.print('isRMSEnabled:'+this._isRMSEnabled);
    return this._isRMSEnabled;
    });
    defineSetter(this, "isRMSEnabled", function(val){
    if(!(val) || val == undefined){
        this._isRMSEnabled = false;
    }else {
        this._isRMSEnabled = val;
    }
    });
},
policy : "",
sessionId : "",
actionType :"",
deviceId : "",
updatedFriendlyName : "",
selectedDeviceData : {},
loadUserManagement : function(sessionId,deviceId,userName){
    this.view.segmentDevices.data = [];
    this.sessionId = sessionId;
    this.deviceId = deviceId;
    this._username = userName;
    this.showLoading();
    this.getUserDevices();
},

getUserDevices : function(){
    this.view.lblRegisteredDevices.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.registeredDevices");
    UserManagementPresentationController.getDevicesForUser(this._username, this.getDevicesSuccess, this.getDevicesFailure);
},

imgOptionsButtononClick : function(){
    var rowData = this.view.segmentDevices.selectedRowItems;
    this.selectedDeviceData = rowData[0];

    //alert(JSON.stringify(this.selectedDeviceData))
    if (this.selectedDeviceData.status1.isVisible === true){
        this.view.lblDeviceStatusChange.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.suspendDevices");
        }
        else{
            this.view.lblDeviceStatusChange.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.activateDevice");
        }
    this.view.flxDeviceExtraOptions.setVisibility(true);
    this.view.forceLayout();
},

btnBackonClick : function(){
    this.view.flxDeviceExtraOptions.setVisibility(false);
    this.view.forceLayout();
},


registeredDeviceBackButtononClick : function(){   
    kony.print("back button called --> registeredDeviceBackButtononClick");    
    EventEmitter.mandatoryEvent.emit(this.registeredDeviceBackButtononClick, "registeredDeviceBackButtononClick", []);
},

lblDeviceStatusOnClick : function(){
    //this.view.segmentDevices.data = [];
    this.view.flxDeviceExtraOptions.setVisibility(false);
    this.changeDeviceStatusOnClick();
    this.view.forceLayout();
},

getDevicesSuccess : function(response){      
    if(response.SearchDevices.length>0){
    let dataSet = response.SearchDevices;
    let deviceData = [];       
    for(var i=0; i<dataSet.length; i++){
        if(dataSet[i].friendlyName && dataSet[i].friendlyName !== null) {
        let devices = {
            "friendlyName" : { "text" : dataSet[i].friendlyName, "enable" : false},
            deviceId : (dataSet[i].deviceId && dataSet[i].deviceId !== null && dataSet[i].deviceId !== "") ? dataSet[i].deviceId : "",
            "status1" :  {"isVisible" : dataSet[i].active,"fontColor":"2c8f1b"},
            "status2" : {"isVisible" : !dataSet[i].active,"fontColor":"8f1b1b"},
            validFrom : (dataSet[i].startDate && dataSet[i].startDate !== null && dataSet[i].startDate !== "") ? dataSet[i].startDate.slice(0,10): "",
            validTo : (dataSet[i].expiryDate && dataSet[i].expiryDate !== null && dataSet[i].expiryDate !== "") ? dataSet[i].expiryDate.slice(0,10) : "",
        }
        deviceData.push(devices);
    }
    this.view.forceLayout();
    }

    let widgetDataMap = {
        "lblDeviceName" : "friendlyName",
        "lblDeviceId" : "deviceId",
        // "imgDeviceActive" : "status1",
        // "imgDeviceSuspended" : "status2",
        "lblDeviceRegisteredDate" : "validFrom",
        "lblDeviceExpiryDate" : "validTo",
        "lblDeviceStatusActive" : "status1",
        "lblDeviceStatusSuspend": "status2"
    };
    this.view.segmentDevices.widgetDataMap = widgetDataMap;      
    this.view.segmentDevices.data = deviceData;
    this.view.forceLayout();
    }
    this.dismissLoading();
    this.view.forceLayout();
},

getDevicesFailure : function(error){
    alert("Failed to get the list of devices");
    this.dismissLoading();
},

deletedeviceButtonClick: function(){
    this.view.flxDeviceExtraOptions.setVisibility(false);
    const deviceList = this.view.segmentDevices.data;
    let l = 0;
    for(let a=0;a < deviceList.length;a++){
        if (deviceList[a].status1.isVisible !== true){
        l++;
        }
    }
    if (l === deviceList.length-1 && this.selectedDeviceData.status1.isVisible === true){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteOnlyActiveDeviceError"));
        this.dismissLoading();
    }
    else if (this.selectedDeviceData.deviceId == this.deviceId){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteCurrentLoggedInDeviceError"));
        this.dismissLoading();
    }
    else if (this.view.segmentDevices.data.length === 1){
        //EventEmitter.mandatoryEvent.emit(this.deleteFailure, "deleteFailure", ["Delete Device Failed, Only One Device left!"]);
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteOnlyActiveDeviceError"));
        this.dismissLoading();
    }
    else{
        var rowData = this.selectedDeviceData;
        this.showLoading();
        this.actionType = "Delete_Device";
        if(this._isRMSEnabled){
                let params = { action_type : this.actionType,
                            app_user_id : this._username};

                this.view.nonFinancialWithoutUI.actionCreateSuccess = status => {   
                                                                                    this.dismissLoading();
                                                                                    this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
                                                                                    
                                                                                };
                this.view.nonFinancialWithoutUI.actionCreateFailure = status => {
                                                                                    this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteDeviceFailed"));
                                                                                    this.dismissLoading();

                                                                                };                                                       

                this.view.nonFinancialWithoutUI.actionCreate(params,this.sessionId);

        } else{

            this.dismissLoading();
            this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
        }
    }
    this.view.forceLayout();
},

passwordSubmitOnClick: function(){
    //this.view.flxPasswordPrompt.setVisibility(false);
    this.showLoading();
    if (this.view.txtEnterPin.text === ""){
        this.dismissLoading();
        this.showPwdPromptError(true, kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinEmpty"));
    }
    else{
        var password = this.view.txtEnterPin.text
        this.view.txtEnterPin.text = "";
        this.view.TransactionSigningMobileSDK.validatePassword(password);
    }
},


verifyPasswordCallback : function(){
    },

signAction : function(){
    this.view.nonFinancialWithoutUI.actionSign("password");
},


actionSignSuccess : function(status) {
    if (this.actionType === "Delete_Device"){
        var deleteDeviceId = this.selectedDeviceData.deviceId;
        this.unassignDevice(deleteDeviceId);
        }
    else if (this.actionType === "device_rename"){
        UserManagementPresentationController.updateFriendlyName(this.selectedDeviceData.deviceId, this.updatedFriendlyName, this.correlationId,
                                                            success =>this.editFriendlyNameSuccess(success), 
                                                            error => this.editFriendlyNameFailure(error)
                                                            );}
    else if (this.actionType === "device_active" || this.actionType === "device_suspend"){
        let newStatus = this.selectedDeviceData.status1.isVisible === true ? "SUSPENDED" : "ACTIVE";
        UserManagementPresentationController.updateDeviceStatus(this.selectedDeviceData.deviceId, newStatus, this.correlationId,success => this.onUpdateDeviceStatusSuccess(success),
                                                                                                                                this.onUpdateDeviceStatusFailure);
    }
    else if (this.actionType === "update_email" || "update_mobile"){
        UserManagementPresentationController.updateAttributes(this._username,this.email,this.mobile,this.firstname,this.lastname,this.externalId,
         this.correlationId, success=>this.updateAttributesSuccess(success), error=>this.updateAttributesFailure(error));
    }
},

actionSignFailure : function(error) {
    this.dismissLoading();
    if (this.actionType === "Delete_Device"){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteDeviceFailed"));
    }
    else if (this.actionType === "device_rename"){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.editFriendlyNameFailed"));
    }
    else if (this.actionType === "device_active" || this.actionType === "device_suspend"){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.changeDeviceStatusFailed"));
    }
    else if (this.actionType === "update_email" || "update_mobile"){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.updateUserAttributeFailed"));
        this.commonEventEmitter(this.updateAttributesFailure, [error]);
    }
},



//Public Method
unassignDevice: function(deviceId){
this.showLoading();
UserManagementPresentationController.unassignDevice(deviceId,"SUSPENDED","",this.correlationId,
                                                    success => this.unassignDeviceSuccess(deviceId,success),
                                                    error => this.unassignDeviceError(error)
                                                    );
},

unassignDeviceSuccess: function(deviceId,response){
    this.deleteDevice(deviceId);
},

unassignDeviceError: function(error){
    this.dismissLoading();
    this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteDeviceError"));
    //EventEmitter.mandatoryEvent.emit(this.deleteFailure, "deleteFailure", ["Delete Device Failed, Something Went Wrong!!"]);

},

editFriendlyNameButtonOnClick : function(){
    this.view.flxDeviceExtraOptions.setVisibility(false);
    this.view.lblError.setVisibility(false);
    this.view.txtEditFriendlyName.text = this.selectedDeviceData.friendlyName.text;
    this.view.flxEditFriendlyName.setVisibility(true);
    this.view.forceLayout();
},


editFriendlyNameCancelOnClick : function(){
    this.view.flxEditFriendlyName.setVisibility(false);
},

editFriendlyNameDoneOnClick : function(){
    if(this.view.txtEditFriendlyName.text === ""){
        this.view.lblError.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.friendlyNameEmpty");
        this.view.lblError.setVisibility(true);
    }
    else if (this.view.txtEditFriendlyName.text === this.selectedDeviceData.friendlyName.text){
        this.view.lblError.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.friendlyNameSame");
        this.view.lblError.setVisibility(true);
    }
    else{
        this.view.flxEditFriendlyName.setVisibility(false);
        this.updatedFriendlyName = this.view.txtEditFriendlyName.text;
        this.editFriendlyName(this.updatedFriendlyName);
    }
},




assignDevice: function(deviceId){
    UserManagementPresentationController.assignDevice(deviceId,"ACTIVE",this._username,this.correlationId,
                                                    success => {this.dismissLoading();
                                                                this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteDeviceError"))
                                                                //this.loadUserManagement(this.sessionId,this.deviceId);
                                                                },
                                                    error => {  this.dismissLoading();
                                                                this.loadUserManagement(this.sessionId,this.deviceId,this._username);
                                                                alert(JSON.stringify(error));
                                                                }
                                                        );
    
},


deleteDevice : function(deviceId){
    UserManagementPresentationController.deleteDevice(deviceId,this.correlationId,
                                                    success => this.deleteDeviceSuccess(success), 
                                                    error =>  this.deleteDeviceError(deviceId,error)
                                                    );
    
},

deleteDeviceSuccess : function(response){
    if(this._isRMSEnabled){
        this.updateRMS(this.rmsActionSuccess);
    }
    this.setSuccessStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deviceDeletedSuccess"));
    this.dismissLoading();
    
},

deleteDeviceError : function(deviceId,response){
    this.assignDevice(deviceId);
    //EventEmitter.mandatoryEvent.emit(this.deleteFailure, "deleteFailure", ["Can not Delete Device, Something went wrong!"]);
},

updateRMS : function(status){
    this.view.nonFinancialWithoutUI.actionUpdate(status);
    },

editFriendlyName : function(newfriendlyName){
    this.showLoading();
    let rowData = this.selectedDeviceData;
    this.actionType = "device_rename";
    if(this._isRMSEnabled){
                let params = { action_type : this.actionType,
                        app_user_id : this._username};

                this.view.nonFinancialWithoutUI.actionCreateSuccess = status => {   this.dismissLoading();
                                                                                    this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
                                                                                };
                this.view.nonFinancialWithoutUI.actionCreateFailure = status => {
                                                                                    this.dismissLoading();
                                                                                    this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.editFriendlyNameFailed"));

                                                                                };

                //this.dismissLoading();
                this.view.nonFinancialWithoutUI.actionCreate(params,this.sessionId);
    } else{

        this.showLoading();
        this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
    }
},

editFriendlyNameSuccess : function(response){
    if(this._isRMSEnabled){
    this.updateRMS(this.rmsActionSuccess);
    }
    this.setSuccessStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deviceFriendlyNameUpdated"));
    this.dismissLoading();
    //this.loadUserManagement(this.sessionId,this.deviceId);
},

editFriendlyNameFailure : function(error){
    this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.friendlyNameError"));
    this.dismissLoading();
},

updateAttributes : function(username,email,mobile,firstname,lastname,externalId,actionType,sessionId=""){
    this.showLoading();
    this._username = username;
    this.email = email;
    this.mobile = mobile;
    this.firstname = firstname;
    this.lastname = lastname;
    this.externalId = externalId;
    this.view.TransactionSigningMobileSDK.username = username;
    this.actionType = actionType;
    this.email = email;
    this.sessionId = sessionId
    if(this._isRMSEnabled){
                let params = { action_type : this.actionType,
                        app_user_id : this._username};

                this.view.nonFinancialWithoutUI.actionCreateSuccess = status => {   this.dismissLoading();
                                                                                    this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
                                                                                };
                this.view.nonFinancialWithoutUI.actionCreateFailure = status => {
                                                                                    this.dismissLoading();
                                                                                    this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.updateUserEmailFailed"));
                                                                                    this.commonEventEmitter(this.updateAttributesFailure, [status]);

                                                                                };
                this.view.nonFinancialWithoutUI.actionCreate(params,this.sessionId);
    } else{
        this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
    }
},

updateAttributesSuccess : function(response){
    if(this._isRMSEnabled){
    this.updateRMS(this.rmsActionSuccess);
    }
    this.dismissLoading();
    this.view.lblRegisteredDevices.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.registeredDevices");
    this.commonEventEmitter(this.updateAttributesSuccess, [response]);
    
},

updateAttributesFailure : function(error){
    this.dismissLoading();
    this.view.lblRegisteredDevices.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.registeredDevices");
    this.commonEventEmitter(this.updateAttributesFailure, [error]);
    
},

changeDeviceStatusOnClick : function(){
    this.showLoading();
    var rowData = this.selectedDeviceData;
    let newStatus = rowData.status1.isVisible === true ? "SUSPEND" : "ACTIVE";
    if (newStatus === "SUSPEND"){
        const deviceList = this.view.segmentDevices.data;
        let l = 0;
        for(let a=0;a < deviceList.length;a++){
            if (rowData.status1.isVisible !== true){
            l++;
            }
    }
    if (l === deviceList.length-1){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.suspendOnlyActiveError"))
        this.dismissLoading();
        return;
    }
    else if (this.selectedDeviceData.deviceId == this.deviceId){
        this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.suspendCurrentDeviceError"));
        this.dismissLoading();
        return;
    }
    }
    this.actionType = "device_active";
    if (newStatus === "SUSPEND"){
        newStatus = "SUSPENDED";
        this.actionType = "device_suspend";
    }
    if(this._isRMSEnabled){
    let params = { action_type : this.actionType,
                            app_user_id : this._username};

                this.view.nonFinancialWithoutUI.actionCreateSuccess = status => {   
                                                                                    this.dismissLoading();
                                                                                    this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
                                                                                };
                this.view.nonFinancialWithoutUI.actionCreateFailure = status => {
                                                                                    this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deviceStatusChangeFailed"));
                                                                                    this.dismissLoading();

                                                                                };                                                         

                this.view.nonFinancialWithoutUI.actionCreate(params,this.sessionId);
    } else{       
        this.dismissLoading();
        this.view.TransactionSigningMobileSDK.signTransaction([this.actionType]);
    }
},

pwdPromtCallback : function(eventType, eventCode){
    kony.print(`ApproveSDK --> Inside pwdPromtCallback with eventType: ${eventType} and eventCode: ${eventCode}`);
    this.dismissLoading();
    this.view.txtEnterPin.text = "";
    if(eventCode == "5000"){
    this.setPasswordScreen(true);
    } if (eventCode == "5001"){
    this.setPasswordScreen(true);
    this.showPwdPromptError(true, sdkConstants.ERROR_PIN);
    }
    if(eventCode == "5002"){
    //this.contextSwitch("UpdatePassword");    
    this.setPasswordScreen(true);
    this.showPwdPromptError(true, sdkConstants.EXPIRED_PIN);    
    }
    this.view.forceLayout();
},

setPasswordScreen : function(visible){
    //this.commonEventEmitter(this.onPasswordPrompt, [visible]);
    this.view.flxPasswordPrompt.setVisibility(visible);
},
showPwdPromptError : function(visible, message){
    //this.setLoadingScreen(false);
    if(visible){
        this.view.lblTransferError.text = message;   
    }
    this.view.lblTransferError.setVisibility(visible);
},

btnPinBack_onClick : function(){
    if(this._isRMSEnabled){
        this.updateRMS(this.rmsActionFailure);
    }

    this.view.lblTransferError.setVisibility(false);
    this.view.txtEnterPin.text = "";
    this.view.flxPasswordPrompt.setVisibility(false);
    if(this.actionType === "update_email" || "update_mobile"){
        this.commonEventEmitter(this.updateAttributesFailure,[kony.i18n.getLocalizedString('i18n.hid.mb.usermanagement.pinAuthCancelled')]);
    }
    
},

SCB_signTransaction : function(otp){

this.correlationId = this.correlationIdUserManagementPrefix + this.generatUUID();
//this.setLoadingScreen(false);
this.setPasswordScreen(false);
this.view.flxPasswordPrompt.setVisibility(false);
this.resetPinUi();
this.showLoading();
if (this._isRMSEnabled){
    this.signAction();
}
else{
    //this.dismissLoading();
    if (this.actionType === "Delete_Device"){
            var deleteDeviceId = this.selectedDeviceData.deviceId;
            this.unassignDevice(deleteDeviceId);
        }
    else if (this.actionType === "device_rename"){
            UserManagementPresentationController.updateFriendlyName(this.selectedDeviceData.deviceId, this.updatedFriendlyName, this.correlationId,
                                                        success =>this.editFriendlyNameSuccess(success), 
                                                            error => this.editFriendlyNameFailure(error)
                                                        );}
    else if (this.actionType === "device_active" || this.actionType === "device_suspend"){
            let newStatus = this.selectedDeviceData.status1.isVisible === true ? "SUSPENDED" : "ACTIVE";
            UserManagementPresentationController.updateDeviceStatus(this.selectedDeviceData.deviceId, newStatus, this.correlationId,success => this.onUpdateDeviceStatusSuccess(success),
                                                                                                                                this.onUpdateDeviceStatusFailure);
        }
    else if (this.actionType === "update_email" || "update_mobile"){
            UserManagementPresentationController.updateAttributes(this._username,this.email,this.mobile,this.firstname,this.lastname,this.externalId, this.correlationId, 
                                                                                        success => this.updateAttributesSuccess(success), error => this.updateAttributesFailure(error));
        } 
    }
},
FCB_signTransaction : function(eventType,message){
    this.resetPinUi();
    kony.print("ApproveSDK ---> FCB_signTransaction with eventType: "+eventType);
    //this.setLoadingScreen(false);
    this.setPasswordScreen(false);
    if (this.actionType === "Delete_Device"){
            this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deleteDeviceFailed"));
        }
    else if (this.actionType === "device_rename"){
            this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.editFriendlyNameFailed"));
            }
    else if (this.actionType === "device_active" || this.actionType === "device_suspend"){
            this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.changeDeviceStatusFailed"));
        }
    else if (this.actionType === "update_email" || "update_mobile"){
            this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.updateUserAttributeFailed"));
            this.commonEventEmitter(this.updateAttributesFailure, [message]);
        }
    this.dismissLoading();
},

onUpdateDeviceStatusSuccess : function(response){
    if (this._isRMSEnabled){
        this.updateRMS(this.rmsActionSuccess);
    }
    this.dismissLoading();
    this.setSuccessStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.deviceStatusUpdatedSuccess"));
},

onUpdateDeviceStatusFailure : function (error) { 
    this.dismissLoading();
    this.setFailureStatus(kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.updateDeviceStatusFailed"));
},

setSuccessStatus: function(status) {
    this.view.lblSuccessBody.text = status;
    this.view.flxSuccess.setVisibility(true);
},

setFailureStatus: function(status) {
    this.view.lblFailureBody.text = status;
    this.view.flxFailure.setVisibility(true);
},

btnSuccess_onClick : function(){
    this.loadUserManagement(this.sessionId,this.deviceId,this._username);
    this.view.flxSuccess.setVisibility(false);
},

btnFailure_onClick : function(){
    //this.loadUserManagement(this.sessionId,this.deviceId);
    this.view.flxFailure.setVisibility(false);
},

commonEventHandler(event,intent){
    if(event){
    event(intent);
    }
},
commonEventEmitter(event,args){
      if(event){
        event.apply(this,args);
      }
    },
generatUUID: function() {
    var uuid = kony.os.createUUID();
    //kony.print("The created UUID is : " + uuid);
    return uuid;
    },

showLoading : function() {
    this.view.flxLoading.setVisibility(true);
},

dismissLoading : function(){
    this.view.flxLoading.setVisibility(false);
},

resetPinUi : function(){
    this.view.lblTransferError.setVisibility(false);
},

getUserAttributes : function(username){
    this.view.lblRegisteredDevices.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.userManagement");
    this.correlationId = this.correlationIdUserManagementPrefix + this.generatUUID();
    UserManagementPresentationController.getUserAttributes(username,this.correlationId,this.getAttributesSuccess,this.getAttributesFailure);
},

getAttributesSuccess : function(response){
    this.commonEventEmitter(this.getAttributesSuccess,[response]);
},

getAttributesFailure : function(error){
    this.view.lblRegisteredDevices.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.registeredDevices");
    this.commonEventEmitter(this.getAttributesSuccess,[error]);
}

};


});
