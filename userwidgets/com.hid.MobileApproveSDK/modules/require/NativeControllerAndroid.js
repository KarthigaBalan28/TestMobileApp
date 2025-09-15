define(['./Inherits', './NativeController'], function(Inherits, NativeController) {
    var NativeControllerAndroid = function(componentInstance) {
          this.componentInstance = componentInstance;
          this.KonyMain = java.import("com.konylabs.android.KonyMain");
          this.konyContext = this.KonyMain.getActivityContext();   
          this.konyActivity = this.KonyMain.getActContext();
          this.sdkWrapperObj = java.newInstance("com.hid.ApproveSDKWrapper");
          NativeController(componentInstance);
    };
    Inherits(NativeControllerAndroid, NativeController);
    
    NativeControllerAndroid.prototype.createContainer = function(qrPayload){
      this.sdkWrapperObj.createContainer(qrPayload,this.konyContext,sdkNotificationManager.getPushId(),this.componentInstance.passwordPromptCallback ,this.componentInstance.exceptionCallback);
    };
    NativeControllerAndroid.prototype.updateUsername =function(username){
      this.sdkWrapperObj.setUsername(username);
    };
    NativeControllerAndroid.prototype.setPasswordToUser =function(password){
      this.sdkWrapperObj.setPasswordForUser(password);
    };
    NativeControllerAndroid.prototype.getPasswordPolicy =function(){
      return this.sdkWrapperObj.getPasswordPolicy(this.konyContext);
    };
    NativeControllerAndroid.prototype.updatePassword =function(oldPassword,newPassword){
      this.sdkWrapperObj.updatePassword(oldPassword,newPassword,this.konyContext,this.componentInstance.updatePwdCallbackInternalComponent,true);
    };
    NativeControllerAndroid.prototype.updatePasswordExplicit =function(oldPassword,newPassword){
      this.sdkWrapperObj.updatePassword(oldPassword,newPassword,this.konyContext,this.componentInstance.updatePwdCallbackInternal,true);
    };
    NativeControllerAndroid.prototype.getLoginFlow =function(pushID){
      kony.print("PushId is ---> " + pushID);
      return this.sdkWrapperObj.getLoginFlow(this.konyContext,pushID,this.componentInstance.getRenewableCallbackSuccess);
    };

    NativeControllerAndroid.prototype.enableBioMetrics = function(password){
      this.sdkWrapperObj.enableBioMetrics(password,this.componentInstance.bioStatusCallback);
    };
    NativeControllerAndroid.prototype.disableBioMetrics = function(){
      this.sdkWrapperObj.disableBioMetrics();
    };
    NativeControllerAndroid.prototype.setBiometricPrompt = function(msg){
      this.sdkWrapperObj.setBiometricPrompt(this.konyActivity,msg);
    };
    NativeControllerAndroid.prototype.checkForBioAvailability = function(){
      return this.sdkWrapperObj.checkForBioAvailability(this.konyContext);
    };
    NativeControllerAndroid.prototype.generateOTP = function(pwd,isBiometricEnabled,label = "totp"){
      return this.sdkWrapperObj.generateOTP(this.konyActivity,pwd,isBiometricEnabled,this.componentInstance.generateOTPSuccess,this.componentInstance.generateOTPFailure,label);
    };
    NativeControllerAndroid.prototype.generateOTPExplicit = function(pwd,isBiometricEnabled, label = "totp"){
      return this.sdkWrapperObj.generateOTP(this.konyActivity,pwd,isBiometricEnabled,this.componentInstance.secureCodeSuccess,this.componentInstance.secureCodeFailure,label);
    };
    NativeControllerAndroid.prototype.renewContainer = function(password){
      this.sdkWrapperObj.renewContainer(password,this.konyContext,this.konyActivity,this.componentInstance.renewContainerCallback,this.componentInstance.renewContainerExceptionCB);
    };
    NativeControllerAndroid.prototype.deleteUserProfile = function(){
      //reason is empty string to delete the container without any reason
      return this.sdkWrapperObj.deleteContainerWithReason(this.konyContext, "");
    };
    NativeControllerAndroid.prototype.deleteContainerWithAuth = function(password){
      //reason is empty string to delete the container without any reason
      this.sdkWrapperObj.deleteContainerAuthWithReason(this.konyContext,this.konyActivity,password,"",this.componentInstance.deleteContainerCallback);   
    };
    NativeControllerAndroid.prototype.verifyPassword = function(password, isBiometricEnabled,bioString){
      this.sdkWrapperObj.verifyPassword(this.konyContext,this.konyActivity,password,isBiometricEnabled,bioString,this.componentInstance.verifyPasswordCallbackInternal);   
    };
    NativeControllerAndroid.prototype.getContainerRenewableDate = function(){
      return this.sdkWrapperObj.getContainerRenewableDate();
    };
  	NativeControllerAndroid.prototype.setNotificationStatus = function(txtId, status, pin){
      return this.sdkWrapperObj.setNotificationStatus(txtId,status,pin,this.componentInstance.scanToApproveCompletionCallback, this.componentInstance.pwdPromptCallback, this.konyContext, this.konyActivity);   
    };
	NativeControllerAndroid.prototype.getDeviceProperty = function(){
      return this.sdkWrapperObj.getDeviceProperty();   
    };
	NativeControllerAndroid.prototype.directClientSignature = function(txMessage, keyMode){
      this.sdkWrapperObj.directClientSignature(this.konyContext, this.konyActivity, txMessage, keyMode, this.componentInstance.generateCallback);
    };
    NativeControllerAndroid.prototype.directClientSignatureWithStatus = function(status, password, isBiometricEnabled){
      this.sdkWrapperObj.directClientSignatureWithStatus(status, password, isBiometricEnabled, this.componentInstance.dcsCallback);
    };
	NativeControllerAndroid.prototype.getContainerFriendlyName = function(){
      return this.sdkWrapperObj.getContainerFriendlyName();
    };
    NativeControllerAndroid.prototype.getMultiContainerFriendlyName = function(){
      return this.sdkWrapperObj.getMultiContainerFriendlyName(this.konyContext);
    };
    NativeControllerAndroid.prototype.setContainerFriendlyName = function(username, friendlyName){
      kony.print("ApproveSDK --> setContainerFriendlyName username: "+username+" friendlyName: "+friendlyName);
      this.sdkWrapperObj.setContainerFriendlyName(this.konyContext, username, friendlyName, this.componentInstance.setNameCallback);
    };
    return NativeControllerAndroid;
});