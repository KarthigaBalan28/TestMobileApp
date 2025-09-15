define({ 
  username : "",
  password : "",
  mode : "",
  form: "",
  interval : 59,
  pwdMinLength : 5,
  pwdMinDiffChar : 5,
  pwdNotSequence : "true",
  pwdMaxLength : 100,
  pwdNotUserAttribute : "true",
  contexts : ["QRCodeMainUI","SecureCodePin","UpdatePassword","ScannerAlertUI","ScanToApproveUI","Password"],
  transactionId: "",
  statusCAL: [],
  attempt : 0,
  timer: 'timer',
  
  //Slider Variables
  deviceHeight : kony.os.deviceInfo().screenHeight,
  deviceWidth : kony.os.deviceInfo().screenWidth,
  heightFactor : 0.060,
  widthFactor : 0.60,
  sliderExtraDp : -4,
  prevX : -1.1,
  prevXDp : 0,
  prevXApprove : -1.1,
  prevXDeny: -1.1,
  prevXDpApprove : 0,
  prevXDpDeny : 0,
  sliderFactor :1,
  radiusFactor : 0.82,
  sliderFullWidth: 0,
  mainFullWidth : 0,
  centreX : 0,
  approveCoordinate : 0,
  denyCoordinate : 0,
  stopTouchListener : false,
  stopTouchListenerDeny :false,
  statusRegistered : "",
  circleDiameter : 0,
  circleRadius :0,
  linesWidthFactor : 0.6,
  linesHeightFactor : 0.05,
  approveListenerActive : false,
  denyListenerActive : false,
  approveSliderMinLeft : 0,
  approveSliderMaxRight :0,
  denySliderMinRight :0,
  denySliderMaxLeft:0,
  approveMaxReached : false,
  denyWidthDx : 0,
  isAscendingOrder : false,
  linesHeightDelta : -1,
  linesWidthDelta : 1,
  // form constants
  frmConstants : {
    PIN_INCORRECT : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin"),
    ERROR_PIN_NOT_ENTERED : kony.i18n.getLocalizedString("i18n.hid.mb.activation.enterPin"),
    ERROR_INTERNET_CONNECTION : kony.i18n.getLocalizedString("i18n.hid.mb.activation.internetOfflineRetry"),
    ERROR_INVALID_QR_CODE : kony.i18n.getLocalizedString("i18n.hid.mb.activation.invalidQrCode"),
    ENABLE_PERMISSION : kony.i18n.getLocalizedString("i18n.hid.mb.activation.permissionPrompt"),
    ERROR_PWD_NOT_ENTERED : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterPin"),
    ERROR_NEW_PWD_NOT_ENTERED : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterNewPin"),
    ERROR_CNF_PWD : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.confirmNewPin"),
    ERROR_PWD_NOT_MATCH : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.pinMismatch"),
    ERROR_PWD_MATCH : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.newPinSameAsOld"),
    ERROR_PWD_NO_ALPHA : kony.i18n.getLocalizedString("i18n.hid.mb.activation.pinOnlyNumbers"),
    ERROR_LENGTH_MIN : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMinLength"),
    ERROR_LENGTH_MAX : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMaxLength"),
    ERROR_PWD_MIN_NUM : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMinDigits"),
    ERROR_PWD_MAX_NUM : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMaxDigits"),
    ERROR_PWD_MIN_ALPHA : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinLetters"),
    ERROR_PWD_MAX_ALPHA : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxLetters"),
    ERROR_PWD_MIN_UPPER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinUppercase"),
    ERROR_PWD_MAX_UPPER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxUppercase"),
    ERROR_PWD_MIN_LOWER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinLowercase"),
    ERROR_PWD_MAX_LOWER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxLowercase"),  
    ERROR_PWD_MIN_SPL : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinSpecialChars"),
    ERROR_PWD_MAX_SPL : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxSpecialChars"),
    STATUS_APPROVE : "accept",
  	STATUS_DENY : "deny",
    STATUS_REPORT : "report",
    PRE_PIN_MESSAGE : kony.i18n.getLocalizedString("i18n.hid.mb.activation.enterPinToViewTxn"),
  },
  preShow : function(){
    // barcodeqrscanner component callbacks
    this.view.barcodeqrscanner.errorCallback = this.errorCallback;
    this.view.barcodeqrscanner.afterScan = this.afterScan;
    this.view.barcodeqrscanner.onClickClose = this.onClickClose;
    // MobileApproveSDK component callbacks
    this.view.MobileApproveSDK.onPasswordPrompt = this.pwdPromptCallback;
    this.view.MobileApproveSDK.updatePasswordSuccess = this.updatePasswordSuccess;
    this.view.MobileApproveSDK.updatePasswordFailure = this.updatePasswordFailure;
    this.view.MobileApproveSDK.setNotificationStatusSuccessCB = this.scanToApproveCompletionCallback;
    
    // UI manipulation and event handling
//     this.view.flxConsensusMain.onTouchMove = (source ,x,y,obj) => this.slide(x);
    this.view.flxApproveSlider.onTouchMove = (source,x,y,changedObj) => this.approveSlide(x);
    this.view.flxDenySlider.onTouchMove = (source,x,y,changedObj) => this.denySlide(x);
    this.view.flxConsensusMain.onTouchEnd = this.resetSlide;
    this.view.flxApproveSlider.onTouchEnd = this.resetApproveSlider;
    this.view.flxDenySlider.onTouchEnd = this.resetDenySlider;
    this.adjustUINew();
//     this.setDefaultFeilds();
    
    this.view.btnSubmitPassword.onClick = this.btnSubmitPassword_onClick;
    this.view.btnUpdatePIN.onClick = this.btnUpdatePIN_onClick;
    this.view.btnPasswordSubmit.onClick = this.btnPasswordSubmit_onClick;
    this.view.btnSecureCodeConfirmOk.onClick = this.btnSecureCodeConfirmOk_onClick;
    this.view.Demoheader.imgLogout.onTouchStart = this.navigateToDashBoard;
    this.view.flxQRCodeMainUI.setVisibility(true);
    this.view.btnYesScannerAlert.onClick = this.btnYesScannerAlert_onClick;
    this.view.btnNoScannerAlert.onClick = this.btnNoScannerAlert_onClick;
    this.view.btnSignTransaction.onClick = this.btnSignTransaction_onClick;
    this.resetSecureCodeUI();
    this.resetUpdatePasswordUI();
    this.view.flxUpdatePassword.setVisibility(false);
    this.view.flxScannerAlertUI.setVisibility(false);
    this.view.flxLoading.setVisibility(false);
    this.view.flxMainUpdatePwd.onTouchEnd = source => {       
    };
    this.view.flxOpaqueUpdatePassword.onTouchEnd = source => {
      if(this.view.flxLoading.isVisible == false){
        this.view.flxUpdatePassword.setVisibility(false);
      }
    }
    // onDeviceBack event handling
    this.view.onDeviceBack = () => {
        this.navigateToDashBoard();
    };
  },
  // handles onNavigate event on the form
  onNavigate : function(intent){
    if(intent){
      this.username = intent.username;
      this.mode = intent.mode;
      this.form = intent.form;
      kony.print("username: "+this.username);
    //   this.view.flxScannerAlertUI.setVisibility(false);
    //   this.contextSwitch("QRCodeMainUI");
     this.view.MobileApproveSDK.username = this.username;
    }
    try{
      this.startScanner();
    }catch(e){
      kony.print("ApproveSDK ---> Error while starting the scanner: "+e);
      this.errorCallback(e);
    }
  }, 
  // to start scanner on the form
  startScanner : function(){
    kony.print("ApproveSDK ---> Inside startScanner");
    let networkStatus = this.checkIfNetworkIsAvailable();
    if(networkStatus === true){
      this.permissionCheck();
    } else {      
      this.scannerAlertHandlerUI(this.frmConstants.ERROR_INTERNET_CONNECTION);
    }
  },
  permissionCheck : function(){
    var permission = kony.application.checkPermission(kony.os.RESOURCE_CAMERA);
    kony.print("ApproveSDK ---> permission status :"+ permission.status);
    kony.print("ApproveSDK ---> can request permission :"+ permission.canRequestPermission);
    if(permission.status === kony.application.PERMISSION_DENIED){
      kony.print("ApproveSDK ---> permission denied");
      if(permission.canRequestPermission){
        kony.application.requestPermission(kony.os.RESOURCE_CAMERA, this.permissionStatusCallback);
      } else {
        this.scannerAlertHandlerUI(this.frmConstants.ENABLE_PERMISSION);
      }
    } else if(permission.status === kony.application.PERMISSION_GRANTED){
      kony.print("ApproveSDK ---> permission granted");
      this.view.barcodeqrscanner.renderScan(this);
     }
  },
  permissionStatusCallback : function(response){
    kony.print("ApproveSDK ---> Inside permissionStatusCallback");
    if(response.status === kony.application.PERMISSION_GRANTED){
      kony.print("ApproveSDK ---> permission granted");
      this.startScanner();        
    } else {
      this.scannerAlertHandlerUI(this.frmConstants.ENABLE_PERMISSION);
    }
  },
  // handles permissionAlertHandler callback from barcodeqrscanner component
  permissionAlertHandler : function(resp){
    kony.print("ApproveSDK ---> Inside permissionAlertHandler");
    if(resp){
        kony.application.openApplicationSettings();
      } else {
        this.navigateToDashBoard();
      }
    },
  
  base64Decode: function(input){
    var parts = input.split('.');
    if (parts.length != 3) {
    //   alert("Invalid QR Code");
      this.scannerAlertHandlerUI(this.frmConstants.ERROR_INVALID_QR_CODE);  
    }
    kony.print("ApproveSDK --> result from scanner"+JSON.stringify(input));

    input = parts[1];

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let output = '';
    let i = 0;

    input = input.replace(/[^A-Za-z0-9\+\/\=]/g, '');

    while (i < input.length) {
      const index1 = chars.indexOf(input.charAt(i++));
      const index2 = chars.indexOf(input.charAt(i++));
      const index3 = chars.indexOf(input.charAt(i++));
      const index4 = chars.indexOf(input.charAt(i++));
      const a = (index1 << 2) | (index2 >> 4);
      const b = ((index2 & 15) << 4) | (index3 >> 2);
      const c = ((index3 & 3) << 6) | index4;

      output += String.fromCharCode(a);
      if (index3 !== 64) output += String.fromCharCode(b);
      if (index4 !== 64) output += String.fromCharCode(c);
    }
    kony.print("ApproveSDK --> dataObj decodeJWT: "+ output);
    return output;
  },
  // handles afterScan callback from barcodeqrscanner component
  afterScan : function(result){
    this.transactionId = result;
    let dataObjString = this.base64Decode(result);
    kony.print("ApproveSDK --> dataObjString afterScan: "+ dataObjString);
    
    if(dataObjString !== undefined){
      dataObjString = dataObjString.trim();
      
      dataObjString = dataObjString.replace(/[^\x20-\x7E]+/g, ''); // to remove the non printable characters
      
      let dataObj = JSON.parse(dataObjString);

      this.txId = dataObj["tds"];
      var cal = dataObj["cal"];
      
      this.status = cal ? Array.from(cal.matchAll(/[^|]+/g), match => match[0]) : [];
      kony.print("ApproveSDK --> this.status: "+this.status);

      let networkStatus = this.checkIfNetworkIsAvailable();
      if(networkStatus === true){
        this.contextSwitch("ScanToApproveUI"); 
        kony.print("ApproveSDK --> Navigating to flxScanToApproveUI");
      } else {
        kony.print("ApproveSDK --> error internet connection");
        this.scannerAlertHandlerUI(this.frmConstants.ERROR_INTERNET_CONNECTION);
      }                     			
    } else {     
      kony.print("ApproveSDK --> error invalid qr code");
      this.scannerAlertHandlerUI(this.frmConstants.ERROR_INVALID_QR_CODE);
    }     
  },
  //handles pwdPromtCallback callback from MobileApproveSDKComponent component - Scan to Login
  pwdPromptCallback : function(eventType,eventCode){
    this.view.flxErrorPin.setVisibility(false);
    kony.print("ApproveSDK ---> Inside pwdPromptCallback");
    kony.print(`ApproveSDK ---> In pwdPromtCallback with eventCode: ${eventCode} and eventType: ${eventType} and type of eventCode`+ typeof(eventCode));
    eventCode = eventCode.trim();
    this.view.tbxPassword.text = "";
    if(eventCode === "5001" || eventCode === 5001){
      this.attempt++;
      kony.print("ApproveSDK ---> Inside pwdPromptCallback ----> Authentication Exception "+ eventCode);
      if(this.attempt <= 1){
        this.view.flxErrorPin.setVisibility(true);
        this.view.flxLoading.setVisibility(false);
        this.view.forceLayout();
      }else{
        //alert flex changes
        this.view.lblScannerAlertMessage.text = kony.i18n.getLocalizedString("i18n.hid.mb.activation.incorrectPinRetry");
        // this.view.flxScannerAlertUITitle.setVisibility(false);
        this.view.flxScannerAlertUIButtons.setVisibility(false);
        this.view.flxScannerAlertUI.height = "20%";
        this.view.flxScannerAlertUI.setVisibility(true);
        this.view.flxPassword.setVisibility(false);
        this.view.forceLayout();
        this.view.flxLoading.setVisibility(false);
        this.view.flxPassword.setVisibility(false);
        // let randomTimer = Math.floor(Math.random()*1000);
    	// this.timer = `timer${randomTimer}`;
        // kony.timer.schedule(this.timer,()=> this.timerFun(this.interval--), 1, true);
        let randomTimer = Math.floor(Math.random()*1000);
        this.timer = `timer${randomTimer}`;
        kony.timer.schedule(this.timer,()=> this.navigateToDashBoard(false),3,false);
      }
    }else if(eventCode === "5002" || eventCode === 5002){
      kony.print("ApproveSDK ---> Inside pwdPromptCallback ----> Update Password Exception "+ eventCode);
      // call Update Password flex.
      this.contextSwitch("UpdatePassword"); 
      this.view.forceLayout();
      this.view.flxLoading.setVisibility(false);
      this.view.flxPassword.setVisibility(false);
    }else{
      this.view.flxLoading.setVisibility(false);
      this.contextSwitch("Password");
      this.view.forceLayout();
    }
  },
   ////////   Update Password method called here .............
  btnUpdatePIN_onClick : function(){
    kony.print("ApproveSDK ---> btnUpdatePIN_onClick");
    this.showErrorPassword(false, "");
    this.view.flxLoading.setVisibility(true);
     this.view.forceLayout();
    if(!this.passwordPolicy){
      kony.print("ApproveSDK ---> Fetching getPasswordPolicy");
      var policy = this.view.MobileApproveSDK.getPasswordPolicy();
      if(policy){
        this.passwordPolicy = JSON.parse(policy) || {};  
      }
    }
    let oldPwd = this.view.tbxCurrentPIN.text;
    let newPwd = this.view.tbxNewPIN.text;
    let cnfPwd = this.view.tbxConfirmUpdPwd.text;
    
    if(oldPwd == "" || oldPwd == " " || oldPwd == undefined || oldPwd === null){
      let error = this.frmConstants.ERROR_PWD_NOT_ENTERED;
      this.showErrorPassword(true,error);
      return;
    }if(newPwd == "" || newPwd == " " || newPwd == undefined || newPwd === null){
      let error = this.frmConstants.ERROR_NEW_PWD_NOT_ENTERED;
      this.showErrorPassword(true,error);
      return;
    }if(cnfPwd == "" || cnfPwd == " " || cnfPwd == undefined || cnfPwd === null){
      let error = this.frmConstants.ERROR_CNF_PWD;
      this.showErrorPassword(true,error);
      return;
    }
    if(oldPwd == newPwd ){ 
        let error = this.frmConstants.ERROR_PWD_MATCH;
        this.showErrorPassword(true,error);
        return;
      }
    if(newPwd != cnfPwd){
      let error = this.frmConstants.ERROR_PWD_NOT_MATCH;
      this.showErrorPassword(true,error);
      return;
    }
    this.password = newPwd;

    kony.print("ApproveSDK ---> passwordpolicy status: "+this.checkPasswordPolicy(newPwd));
    if(this.checkPasswordPolicy(newPwd)){      
      kony.print("ApproveSDK ---> Updating my Password");
      this.view.MobileApproveSDK.updatePassword(oldPwd,newPwd);
    }
  },    
  resetUpdatePasswordUI : function(){
    this.view.tbxCurrentPIN.text = "";
    this.view.tbxNewPIN.text = "";
    this.view.tbxConfirmUpdPwd.text = "";
    this.showErrorPassword(false);
    this.view.flxMainUpdatePwd.setVisibility(true);
    this.view.flxUpdatePwdSuccess.setVisibility(false);
  },
  showErrorPassword : function(visible,msg = ""){
    if(this.contexts == "UpdatePassword"){
      this.view.lblErrorPasswordPR.text  = msg;
      this.view.flxErrorPwdPR.setVisibility(visible);
      this.view.flxLoading.setVisibility(false);
      this.view.forceLayout();
    }else if(this.contexts == "Password"){
      this.view.lblErrorPin.text  = msg;
      this.view.flxErrorPin.setVisibility(visible);
      this.view.flxLoading.setVisibility(false);
      this.view.forceLayout();
    }else{
      //nothing
      kony.print("Error Message : " + msg);
    }
    
  },
  //  Validate Password method called here .............
  btnPasswordSubmit_onClick : function(){
    kony.print("ApproveSDK --> Inside btnPasswordSubmit_onClick");
    let PIN = this.view.txtEnterPin.text;
    if(PIN === "" || PIN === null){
      this.showPwdPromptError(true, this.frmConstants.ERROR_PIN_NOT_ENTERED);
      return;
    }
    this.view.MobileApproveSDK.validatePassword(PIN);
    this.view.flxLoading.setVisibility(true);
    this.view.forceLayout();
  },
  
  btnSubmitPassword_onClick : function(){
    kony.print("Password Clicked");
    this.view.flxErrorPin.setVisibility(false);
    if(this.view.tbxPassword.text == "" || this.view.tbxPassword.text == null  || this.view.tbxPassword.text == undefined){
      this.view.lblErrorPin.text = this.frmConstants.PIN_EMPTY;
      this.view.flxErrorPin.setVisibility(true);
      this.view.forceLayout();
      return;
    }
    this.view.flxLoading.setVisibility(true);
    var txID = this.transactionId;
    var pin = this.view.tbxPassword.text;
    this.view.MobileApproveSDK.setNotificationStatus(txID, this.statusRegistered, pin);
  },
  
  btnSecureCodeConfirmOk_onClick : function(){
    this.navigateToDashBoard();
  },
  onNotifyPassword : function(){
      kony.print("ApproveSDK ---> FundTransfer onNotifyPassword ");
      this.contextSwitch("SecureCodePin");
    },
  SCB_passwordUpdate : function(){
      this.view.flxLoading.setVisibility(false);
      this.view.MobileApproveSDK.validatePassword(this.password);
    }, 

  FCB_passwordUpdate : function(eventType,message){
      kony.print(`ApproveSDK --> In FCB_passwordUpdate with eventType: ${eventType} and eventCode: ${message}`);
      this.view.flxLoading.setVisibility(false);
      let error = this.frmConstants.PIN_INCORRECT;
      this.showErrorPassword(true,error);
    },
  // handles signTransactionSuccess callback from TransactionSigning component
  signTransactionSuccess : function(otp){
    kony.print("ApproveSDK ---> Inside signTransactionSuccess");
    this.contextSwitch("SecureCodePin");
//     this.view.flxQRCodeMainUI.setVisibility(false);
    this.view.lblSecureCodeText.text = otp;
//     this.view.flxSecureCodePin.setVisibility(true);
    this.view.flxPasswordPrompt.setVisibility(false);
    this.view.flxSecureCodeConfirmation.setVisibility(true);
    this.view.flxLoading.setVisibility(false);
    let randomTimer = Math.floor(Math.random()*1000);
    this.timer = `timer${randomTimer}`;
    kony.timer.schedule(this.timer,()=> this.timerFun(this.interval--), 1, true);
  },
  // handles signTransactionFailure callback from TransactionSigning component
  signTransactionFailure : function(exception,message){
    kony.print("ApproveSDK ---> Inside signTransactionFailure with error: "+JSON.stringify(message));
    this.view.flxLoading.setVisibility(false);
    this.showPwdPromptError(true,"Error while generating the OTP");
  },
  scannerAlertHandler : function(resp){
    kony.print("ApproveSDK ---> Inside scannerAlertHandler");
    if(resp){
      this.startScanner();
    } else {
      try{
        this.navigateToDashBoard();
      } catch(err){
        kony.print("Error while closing the app: "+err);
      }
    }  
  },
  errorHandler : function(resp){
    kony.print("ApproveSDK ---> Inside errorHandler");
    if(resp){
      this.startScanner();
    } else {
      try{
        this.navigateToDashBoard();
      } catch(err){
        kony.print("Error while redirecting to pre-login screen: "+err);
      }
    }  
  },
  // handles error callback from barcodeqrscanner component
  errorCallback : function(error){
    kony.print("ApproveSDK ---> Inside errorCallback: "+JSON.stringify(error));
    if(this.isEmpty(error)){
      kony.print("ApproveSDK ---> Inside error isEmpty: true ");
      this.errorHandler(true);
    }else{
      this.scannerAlertHandlerUI("Please click yes to continue..");
    }    
  },
  onClickClose : function(){
    try{
        this.navigateToDashBoard();
      } catch(err){
        kony.print("ApproveSDK ---> Error while redirecting to pre-login screen: "+err);
      }
  },
  navigateToDashBoard : function(){
    kony.print("ApproveSDK ---> Inside navigateToDashBoard");
    var username = this.username;
    var intent = {
      "username" : username
    };  
//     let form = "frmPreLoginDashboard";
    let form = this.form;
    kony.print("ApproveSDK ---> Navigating to Form: "+ form);
    var dashboard = new kony.mvc.Navigation(form);
    this.view.flxQRScanMain.setVisibility(true);
    this.resetSecureCodeUI();
    this.resetUpdatePasswordUI();
    dashboard.navigate(intent);
    this.attempt = 0;
    this.interval = 59;
    //reset alert flex changes
    // this.view.flxScannerAlertUITitle.setVisibility(true);
    this.view.flxScannerAlertUIButtons.setVisibility(true);
    this.view.flxScannerAlertUI.height = "30%";
  },
  timerFun : function(sec){   
    if(sec === 0){
      this.interval = 59;
      this.resetSecureCodeUI(); 
      this.navigateToDashBoard();
    }
    var text = sec < 10 ? `0${sec}`:`${sec}`;
    let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
    str = str.replace("${text}", text);
    this.view.lblSecureCodeTimeout.text = str;
  },
  resetSecureCodeUI : function(){
    this.view.flxSecureCodePin.setVisibility(false);
    this.view.flxPasswordPrompt.setVisibility(true);
    this.view.flxSecureCodeConfirmation.setVisibility(false);
    this.view.lblSecureCodeText.text = "";
    this.showPwdPromptError(false,"");
    try{
      kony.timer.cancel(this.timer);
    }catch(e){
      //Don't do anything
    }
    this.interval = 59;
    let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
    str = str.replace("${text}", this.interval);
    this.view.lblSecureCodeTimeout.text = str;
  },
  // PasswordPrompt error message display
  showPwdPromptError : function(visible, message){
    if(visible){
      this.view.lblTransferError.text = message;   
    }
    this.view.lblTransferError.setVisibility(visible);
  },
  //Checking for platform is Android
  isAndroid : function(){
    var deviceInfo = kony.os.deviceInfo();
    return deviceInfo.name.toLowerCase() === 'android';
  },
  isEmpty : function(obj) {
    if(obj === undefined || obj === null){
      return true;
    }
    return JSON.stringify(obj) === JSON.stringify({});
  },
  // Generic Kony UI alert creation
  konyAlertUI(alertHandler,message) {
    let basicConfig = {
      alertType : constants.ALERT_TYPE_CONFIRMATION,
      message : message,
      alertHandler : alertHandler
    };
    let pspConfig = {
      "contentAlignment": constants.ALERT_CONTENT_ALIGN_CENTER
    };
    kony.ui.Alert(basicConfig, pspConfig);               
  },
  //Methods below are for handling custom alert
  scannerAlertHandlerUI : function(message){
    kony.print("ApproveSDK ---> Inside scannerAlertHandlerUI");
    this.view.lblScannerAlertMessage.text = message;
    this.view.flxQRScanMain.setVisibility(false);
    this.view.flxScannerAlertUI.setVisibility(true);
    this.view.forceLayout();
  },
  btnYesScannerAlert_onClick : function(){
    let message = this.view.lblScannerAlertMessage.text;
    if(message === this.frmConstants.ENABLE_PERMISSION){
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.view.flxQRScanMain.setVisibility(true);
      this.permissionAlertHandler(true);        
    }else{
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.view.flxQRScanMain.setVisibility(true);
      this.scannerAlertHandler(true);
    }
  },
  btnNoScannerAlert_onClick : function(){
    let message = this.view.lblScannerAlertMessage.text;
    if(message === this.frmConstants.ENABLE_PERMISSION){
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.view.flxQRScanMain.setVisibility(true);
      this.permissionAlertHandler(false);
    }else{
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.view.flxQRScanMain.setVisibility(true);
      this.scannerAlertHandler(false);
    }      
  },

  contextSwitch: function(context) {
    this.contexts.forEach(ctx => {
      this.view[`flx${ctx}`].setVisibility(ctx === context);
    });
    this.view.forceLayout();
  },

  checkPasswordPolicy : function(pwd){
    kony.print("ApproveSDK ---> inside checkPasswordPolicy "+pwd);
    if(this.passwordPolicy.hasOwnProperty("minAlpha") && +this.passwordPolicy.minAlpha === 0){
      return this.checkPinPolicy(pwd);
    }
    let noOfAlpha = this.countAlphacountAlphabets(pwd);
    let noOfNumeric = this.countNumeric(pwd);
    let noOfLowerCase = this.countLowerCase(pwd);
    let noOfUpperCase = this.countUpperCase(pwd);
    let noOfSpl = this.countSplCharacter(pwd);
    if(this.passwordPolicy.hasOwnProperty("minLength") && pwd.length < +this.passwordPolicy.minLength){
      let error = this.frmConstants.ERROR_PWD_MIN_SPL.replace(/#/,this.passwordPolicy.minLength );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxLength") && pwd.length > +this.passwordPolicy.maxLength){
      let error = this.frmConstants.ERROR_LENGTH_MAX.replace(/#/,this.passwordPolicy.maxLength );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minAlpha") && noOfAlpha < +this.passwordPolicy.minAlpha){
      let error = this.frmConstants.ERROR_PWD_MIN_ALPHA.replace(/#/,this.passwordPolicy.minAlpha );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxAlpha") && noOfAlpha > +this.passwordPolicy.maxAlpha){
      let error = this.frmConstants.ERROR_PWD_MAX_ALPHA.replace(/#/,this.passwordPolicy.maxAlpha );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minNumeric") && noOfNumeric < +this.passwordPolicy.minNumeric){
      let error = this.frmConstants.ERROR_PWD_MIN_NUM.replace(/#/,this.passwordPolicy.minNumeric );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxNumeric") && noOfNumeric > +this.passwordPolicy.maxNumeric){
      let error = this.frmConstants.ERROR_PWD_MAX_NUM.replace(/#/,this.passwordPolicy.maxNumeric );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minUpperCase") && noOfUpperCase < +this.passwordPolicy.minUpperCase){
      let error = this.frmConstants.ERROR_PWD_MIN_UPPER.replace(/#/,this.passwordPolicy.minUpperCase );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxUpperCase") && noOfUpperCase > +this.passwordPolicy.maxUpperCase){
      let error = this.frmConstants.ERROR_PWD_MAX_UPPER.replace(/#/,this.passwordPolicy.maxUpperCase );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minLowerCase") && noOfLowerCase < +this.passwordPolicy.minLowerCase){
      let error = this.frmConstants.ERROR_PWD_MIN_LOWER.replace(/#/,this.passwordPolicy.minLowerCase );
      this.showErrorPassword(true,error); 
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxLowerCase") &&  noOfLowerCase > +this.passwordPolicy.maxLowerCase){
      let error = this.frmConstants.ERROR_PWD_MAX_LOWER.replace(/#/,this.passwordPolicy.maxLowerCase );
      this.showErrorPassword(true,error); 
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minSpl") && noOfSpl < +this.passwordPolicy.minSpl){
      let error = this.frmConstants.ERROR_PWD_MIN_SPL.replace(/#/,this.passwordPolicy.minSpl );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxSpl") && noOfSpl > +this.passwordPolicy.maxSpl){
      let error = this.frmConstants.ERROR_PWD_MAX_SPL.replace(/#/,this.passwordPolicy.maxSpl );
      this.showErrorPassword(true,error);
      return false;
    }
  },
  checkPinPolicy : function(pin){
    kony.print("ApproveSDK ---> Inside checkPinPolicy method")
    let isSequencePresent = this.seqCheckPin(pin);
    //       alert(isSequencePresent);
    if(isNaN(pin)){
      let error = this.frmConstants.ERROR_PWD_NO_ALPHA;
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minNumeric") && pin.length < +this.passwordPolicy.minNumeric){
      let error = this.frmConstants.ERROR_LENGTH_MIN_PIN.replace(/#/,this.passwordPolicy.minNumeric );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxNumeric") && pin.length > +this.passwordPolicy.maxNumeric){
      let error = this.frmConstants.ERROR_LENGTH_MAX_PIN.replace(/#/,this.passwordPolicy.maxNumeric );
      this.showErrorPassword(true,error);
      return false;
    }      
    if((isSequencePresent)){
      let error = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.noSequentialChars");
      this.showErrorPassword(true,error);
      return false;
    }
    return true;
  },
  countAlphabets : function(pwd){
    return  pwd.replace(/[^a-zA-Z]/g, '').length;
  },
  countNumeric : function(pwd){
    return  pwd.replace(/[^0-9]/g, '').length;
  },
  countUpperCase : function(pwd){
    return pwd.replace(/[^A-Z]/g,'').length;
  },
  countLowerCase : function(pwd){
    return pwd.replace(/[^a-z]/g,'').length;
  },
  countSplCharacter : function(pwd){
    return pwd.replace(/[a-zA-Z0-9]/g,'').length;
  },
  seqCheckPin: function(numberString) {
    if(this.sameSequence(numberString)){
      return true;
    }
    if(this.haveSequence(numberString)){
      return true;
    }
    return false;
  },
  sameSequence : function(s){
    let count = 0;
    let cur = 0;
    let prev = 0;
    let l = s.length;
    for(let i = 1;i < l;i++){
      cur = +s[i];
      prev = +s[i-1];
      if (cur-prev === 0){
        count += 1;
      }
      else{
        count = 0;
      }

      if (count === 3){
        return true;
      }
    }
    return false;
  },
  haveSequence : function(s){
    let l = s.length;
    let one = 0;
    let negativeone = 0;
    let cur = 0;
    let prev = 0;
    let currem = 0;
    let prevrem = 0;
    for(let i = 1;i < l; i ++){
      cur = +s[i];
      prev = +s[i-1];
      if(i < 4){
        if (cur - prev === 1){
          one += 1;
        }
        else if (cur - prev === -1){
          negativeone += 1;
        }
      }
      else{
        currem = +s[i-3];
        prevrem = +s[i-4];
        if (currem - prevrem === 1){
          one -= 1;
        }
        else if (currem - prevrem === -1){
          negativeone -= 1;
        }
        if (cur - prev === 1){
          one += 1;
        }
        else if (cur - prev === -1){
          negativeone += 1;
        }
      }
      if (one === 3 || negativeone === 3){
        return true;
      }
    }
    return false;
  },
  // checks for internet availability
  checkIfNetworkIsAvailable : function() {
    var options = {
      "requestWithPermission" : true
    };
    return kony.net.isNetworkAvailable(constants.NETWORK_TYPE_ANY, options);
  },
  
  updateStatus : function(status){
    this.view.flxLoading.setVisibility(false);
    var txID = this.transactionId;
    kony.print("ApproveSDK ---> updateStatus TransactionID " + txID);
    kony.print("ApproveSDK ---> updateStatus Status " + status);
    this.view.MobileApproveSDK.setNotificationStatus(txID,status,"");
    this.contextSwitch("Password");
    this.view.flxLoading.setVisibility(true);
  },

  btnSignTransaction_onClick: function(){
    var txtContent = this.transactionId ;
    var status = this.view.lstBox.selectedKey;
    var pin = this.view.txtPin.text;
    this.view.MobileApproveSDK.setNotificationStatus(txtContent, status, pin); 
    this.view.flxLoading.setVisibility(true);
  },

  scanToApproveCompletionCallback: function(status){
    this.view.flxLoading.setVisibility(true);
    this.view.forceLayout();
    kony.print("ApproveSDK ----> Success Status is " + status);
    if (status === "true" || status === true){
      //alert flex changes
      this.view.lblScannerAlertMessage.text = kony.i18n.getLocalizedString("i18n.hid.mb.activation.logonValidationSuccess");
    //   this.view.flxScannerAlertUITitle.setVisibility(false);
      this.view.flxScannerAlertUIButtons.setVisibility(false);
      this.view.flxScannerAlertUI.height = "20%";
      this.view.flxScannerAlertUI.setVisibility(true);
      this.view.forceLayout();
      this.view.flxLoading.setVisibility(false);
      this.view.flxPassword.setVisibility(false);
      kony.print("Success");
      let randomTimer = Math.floor(Math.random()*1000);
      this.timer = `timer${randomTimer}`;
      kony.timer.schedule(this.timer,()=> this.navigateToDashBoard(false),2,false);
    }else{
      this.view.flxLoading.setVisibility(false);
      this.view.lblScannerAlertMessage.text = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
      this.view.flxScannerAlertUI.setVisibility(true);
      this.view.forceLayout();
      kony.print("ApproveSDK ----> Something went Wrong!! Please try again.");
    }
  },
  updatePasswordSuccess : function(){
    this.view.flxMainUpdatePwd.setVisibility(false);
    this.view.flxUpdatePwdSuccess.setVisibility(true);
    this.view.flxLoading.setVisibility(false);
    this.view.forceLayout();
    let randomTimer = Math.floor(Math.random()*1000);
    this.timer = `timer${randomTimer}`;
    kony.timer.schedule(this.timer,()=> this.showUpdatePINUI(false),2,false);
  },

  updatePasswordFailure : function(exception,message){
    if(exception == "AuthenticationException"){
      message = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin");
    }
    this.showUpdatePINError(true,message);
    this.view.flxLoading.setVisibility(false);
  },
  showUpdatePINUI : function(visible){
    this.interval = 59;
    this.view.flxUpdatePassword.setVisibility(visible);
    this.view.forceLayout();
  },
  
  //Slider UI
  AdjustUI(){
      let height = Math.floor(this.deviceHeight * this.heightFactor);
      let width = Math.floor(this.deviceWidth * this.widthFactor);
      this.mainFullWidth = width;
      this.view.flxConsensusMain.height = height + "dp";
      this.view.flxConsensusMain.width = width + "dp";
      let sliderHeight = height + this.sliderExtraDp;
      let sliderWidth = sliderHeight;
      this.approveCoordinate = Math.ceil(sliderWidth/2);
      this.denyCoordinate = Math.ceil(width - sliderWidth/2);
      this.sliderFullWidth = sliderWidth;
      this.sliderFactor = Math.floor(width/sliderWidth);
      kony.print("AdjustUI ---> sliderFactor " + this.sliderFactor);
      kony.print("AdjustUI ---> sliderWidth " + sliderWidth);
      this.view.flxSlider.height = sliderHeight + "dp";
      this.view.flxSlider.width = sliderWidth + "dp";
      let sliderX = Math.floor((this.deviceWidth/2)-sliderWidth/2);
      centreX = Math.ceil(width/2);
      prevXDp = sliderX;
      kony.print("AdjustUI ---> sliderX" + sliderX);
      this.view.flxSlider.centerX = sliderX + "dp";
    },
    adjustUINew : function(){
       if(!this.isAndroid()){
          kony.print("ApproveSDK ---> IOS device");
          this.heightFactor = 0.05;
          this.linesHeightFactor = 0.05;
          this.linesWidthDelta = 2;
          this.linesHeightDelta = 0;
       }
       let height = Math.floor(this.deviceHeight * this.heightFactor);
       let width = Math.floor(this.deviceWidth * this.widthFactor);
       this.mainFullWidth = width;
       this.view.flxApproveSlider.height = height + "dp";
       this.view.flxApproveSlider.width = width + "dp";
       this.view.flxDenySlider.height = height + "dp";
       this.view.flxDenySlider.width = width + "dp"; 
       this.circleDiameter = Math.floor((height * this.radiusFactor)-3);
       this.view.flxCircleApprove.height = this.circleDiameter + "dp";
       this.view.flxCircleApprove.width = this.circleDiameter + "dp";
       this.view.flxCircleDeny.height = this.circleDiameter + "dp";
       this.view.flxCircleDeny.width = this.circleDiameter + "dp";
       this.view.flxApproveDarkNew.height = this.circleDiameter + "dp"
       this.view.flxDenyDarkNew.height = this.circleDiameter + "dp";
       let circleLeft = Math.ceil((height - this.circleDiameter)/2);
       this.circleRadius = Math.floor(this.circleDiameter/2);
       kony.print("AdjustUI ---> circleLeft" +circleLeft );
       kony.print("AdjustUI ---> circleRadius" +this.circleRadius);
       this.view.flxCircleApprove.centerX= (circleLeft + this.circleRadius) + "dp";
       this.view.flxApproveDarkNew.left = circleLeft +"dp";
       this.view.flxDenyDarkNew.right = circleLeft + "dp";
       this.view.flxCircleDeny.centerX = (width - circleLeft - this.circleRadius) + "dp"; //-1
       this.approveSliderMinLeft = circleLeft;
       this.approveSliderMaxRight = circleLeft + this.circleDiameter;
       this.denySliderMinRight = width-circleLeft;
       this.denySliderMaxLeft = width-this.circleDiameter-circleLeft;
       this.prevXDpApprove = circleLeft + this.circleRadius;
       this.prevXDpDeny = width - circleLeft - this.circleRadius;
       let upLineWidth = Math.ceil(this.linesWidthFactor*this.circleDiameter*Math.sin(Math.PI/4));
       let upLineHeight = Math.ceil(this.linesHeightFactor*this.circleDiameter) + this.linesHeightDelta;
       let upLineLeft = Math.ceil((this.circleDiameter - upLineWidth)/2)+1;
       let downLineWidth = upLineWidth-upLineHeight +this.linesWidthDelta;
       let downLineHeight = upLineHeight;
       let downLineLeft = upLineLeft-upLineHeight;
       this.view.flxApproveLineUp.width = upLineWidth + "dp";
       this.view.flxApproveLineUp.height = upLineHeight + "dp";
       this.view.flxApproveLineUp.left = upLineLeft + "dp";
       this.view.flxApproveLineDown.width = downLineWidth + "dp";
       this.view.flxApproveLineDown.height = downLineHeight + "dp";
       this.view.flxApproveLineDown.left = downLineLeft + "dp";
       this.view.flxDenyLineUp.width = upLineWidth + "dp";
       this.view.flxDenyLineUp.height = upLineHeight + "dp";
       this.view.flxDenyLineUp.left = upLineLeft + "dp";
       this.view.flxDenyLineDown.width = downLineWidth + "dp";
       this.view.flxDenyLineDown.height = downLineHeight + "dp";
       this.view.flxDenyLineDown.left = downLineLeft + "dp";  
       this.approveCoordinate = this.mainFullWidth-circleLeft-this.circleRadius;
       this.denyCoordinate = this.circleRadius + circleLeft;
       this.denyWidthDx = (this.mainFullWidth - circleLeft - this.circleRadius);
    },
    checkCordinates : function(){
      if(this.statusRegistered !=""){
        this.contextSwitch("Loading");
        this.updateStatus(this.frmConstants.STATUS_DENY);     
      }
    },
    slide : function(x){
      if(this.stopTouchListener){
        return
      }
      kony.print("AdjustUI ---> sliderX" + x);
      var sliderLeftLimit = (this.mainFullWidth/2)-(this.sliderFullWidth/2);
      var sliderRightLimit = (this.mainFullWidth/2)+(this.sliderFullWidth/2);
      if(this.prevX === -1.1){
        kony.print("AdjustUI ---> minX " + sliderLeftLimit);
        kony.print("AdjustUI ---> MaxX " + sliderRightLimit);
        if(x < sliderLeftLimit || x > sliderRightLimit){
          return;
        }
        this.prevX = x;
      }
      if(x <= this.approveCoordinate){
        this.stopTouchListener =true;
        this.statusRegistered = this.frmConstants.STATUS_APPROVE;
        //this.contextSwitch("Loading");
        this.updateStatus(this.frmConstants.STATUS_APPROVE);
        return;
      }
      if(x >= this.denyCoordinate){
        this.stopTouchListener =true;
       // this.contextSwitch("Loading");
        this.statusRegistered = this.frmConstants.STATUS_DENY;
        this.updateStatus(this.frmConstants.STATUS_DENY);
        return;
      }
      let polarDx = this.prevX - x;
      kony.print("AdjustUI ---> polarDx " + polarDx);
      let dx = (this.prevXDp - polarDx);
      kony.print("AdjustUI ---> dx " + dx);
      if(x < sliderLeftLimit){
        this.view.flxSlider.skin = "sknSliderApprove";
        this.view.flxApproveDark.width = Math.floor(this.centreX-dx+(this.sliderFullWidth/2)) + "dp"; //+width.substring(0,width.lenth-2) +  Math.abs(dw) + "dp";
      }else if(x > sliderRightLimit){
        this.view.flxSlider.skin = "sknDenyFlxNew1"; //sknSliderDeny
        this.view.flxDenyDark.width = Math.floor(dx-this.centreX-(this.sliderFullWidth/2)) + "dp";//+width.substring(0,width.lenth-2) +  dw + "dp";
      }else{
        this.view.flxSlider.skin = "sknSliderNormal";
      }
      this.view.flxSlider.centerX  = dx + "dp";
      this.prevXDp = dx;
      this.prevX = x;
    },
    approveSlide : function(x){
       if(this.stopTouchListener ){
         kony.print("AdjustUI ---> Approve coordinate is" + this.approveCoordinate);
         this.view.flxCircleApprove.centerX  = this.approveCoordinate + "dp";
         this.view.flxApproveDarkNew.width = (this.approveCoordinate-this.circleRadius)+"dp";
        return;
      }
      if(this.denyListenerActive){
        return;
      }
      kony.print("AdjustUI ---> sliderX" + x);
      this.approveListenerActive = true;
      var sliderLeftLimit = this.approveSliderMinLeft;
      var sliderRightLimit = this.approveSliderMaxRight;
      if(this.prevXApprove === -1.1){
        kony.print("AdjustUI ---> minX " + sliderLeftLimit);
        kony.print("AdjustUI ---> MaxX " + sliderRightLimit);
        if(x < sliderLeftLimit || x > sliderRightLimit){
          return;
        }
        this.prevXApprove = x;
      }
      if(x >= this.approveCoordinate){
        this.stopTouchListener =true;
      //  statusRegistered = sdkConstants.STATUS_APPROVE;
       // this.updateStatus(sdkConstants.STATUS_APPROVE);
      }
      let polarDx = this.prevXApprove- x;
      kony.print("AdjustUI ---> polarDx " + polarDx);
      let dx = (this.prevXDpApprove - polarDx);
      kony.print("AdjustUI ---> dx " + dx);
      if(x > sliderRightLimit){
        this.view.flxCircleApprove.skin = "sknApproveFlxNormal2";
        this.view.flxApproveLineUp.skin = "sknApproveLineFocus";
        this.view.flxApproveLineDown.skin = "sknApproveLineFocus";
        this.view.flxApproveDarkNew.width = dx + this.circleRadius-this.approveSliderMinLeft + "dp";
      }else{
        return;
      }
      this.view.flxCircleApprove.centerX  = dx + "dp";
      this.prevXDpApprove = dx;
      this.prevXApprove = x;
      if(this.stopTouchListener){
        this.statusRegistered = this.frmConstants.STATUS_APPROVE;
        this.updateStatus(this.frmConstants.STATUS_APPROVE);
      }
    },    
    denySlide : function(x){
       if(this.stopTouchListenerDeny){
         this.view.flxCircleDeny.centerX  = this.denyCoordinate+"dp";
         this.view.flxDenyDarkNew.width = (this.mainFullWidth- this.denyCoordinate + this.approveSliderMinLeft)+ "dp";
        return;
      }
      if(this.approveListenerActive){
         return;
       }
      kony.print("AdjustUI ---> sliderX" + x);
      this.denyListenerActive = true;
      var sliderLeftLimit = this.denySliderMaxLeft;
      var sliderRightLimit = this.denySliderMinRight;
      if(this.prevXDeny === -1.1){
        kony.print("AdjustUI ---> minX " + sliderLeftLimit);
        kony.print("AdjustUI ---> MaxX " + sliderRightLimit);
        if(x < sliderLeftLimit || x > sliderRightLimit){
          return;
        }
        this.prevXDeny = x;
      }
      if(x <= this.denyCoordinate){
        kony.print("De")
        this.stopTouchListenerDeny =true;
      }
      let polarDx = this.prevXDeny - x;
      kony.print("AdjustUI ---> polarDx " + polarDx);
      let dx = ( this.prevXDpDeny - polarDx);
      kony.print("AdjustUI ---> dx " + dx);
      if(x < sliderLeftLimit){
        this.view.flxCircleDeny.skin = "sknDenyFlxNormal1";
        this.view.flxDenyLineUp.skin = "sknDenyLineFocus";
        this.view.flxDenyLineDown.skin = "sknDenyLineFocus";
        this.view.flxDenyDarkNew.width = (this.mainFullWidth- dx)+this.approveSliderMinLeft;//( dx + circleRadius-approveSliderMinLeft)) + "dp";
      }else{
        return;
      }
      this.view.flxCircleDeny.centerX  = dx;//denyWidthDx-dx + "dp";
      kony.print("AdjustUI ---> WidthDx " + this.denyWidthDx);
      kony.print("AdjustUI ---> mainFullWidth " + this.mainFullWidth);
      kony.print("AdjustUI ---> newDx " + (this.denyWidthDx - dx));
      this.prevXDpDeny = dx;
      this.prevXDeny = x;
      this.denyWidthDx -= dx;
      if(this.stopTouchListenerDeny){
        this.statusRegistered = this.frmConstants.STATUS_DENY;
        this.updateStatus(this.frmConstants.STATUS_DENY);
      }
    },
    resetSlide : function(){
      this.resetApproveSlider();
      this.resetDenySlider();
    },
  	resetDenySlider : function(){
      this.prevXDpDeny = this.mainFullWidth - this.approveSliderMinLeft - this.circleRadius;// = mainFullWidth-circleDiameter-approveSliderMinLeft;
      this.prevXDeny =-1.1;
      this.denyWidthDx =  (this.mainFullWidth - this.approveSliderMinLeft - this.circleRadius);
      this.view.flxCircleDeny.centerX= (this.mainFullWidth - this.approveSliderMinLeft - this.circleRadius) + "dp";
      this.view.flxDenyDarkNew.width = "0dp";
      this.view.flxCircleDeny.skin = "sknDenyFlxNormal1";
      this.view.flxDenyLineUp.skin = "sknApproveLineNormal";
      this.view.flxDenyLineDown.skin = "sknApproveLineNormal";
      this.stopTouchListenerDeny = false;
      this.denyListenerActive = false;
    },
    resetApproveSlider : function(){
      this.prevXDpApprove = this.approveSliderMinLeft + this.circleRadius;
      this.prevXApprove =-1.1;
      this.view.flxCircleApprove.centerX= (this.approveSliderMinLeft + this.circleRadius) + "dp";
      this.view.flxApproveDarkNew.width = "0dp";
      this.view.flxCircleApprove.skin = "sknApproveFlxNormal2";
      this.view.flxApproveLineUp.skin = "sknApproveLineNormal";
      this.view.flxApproveLineDown.skin = "sknApproveLineNormal";
      this.stopTouchListener = false;
      this.approveMaxReached = false;
      this.approveListenerActive = false;
    },
  	approveSlider_onTouchEnd: function(){
      this.resetApproveSlider();
      this.resetUpdatePasswordUI();
    },
//   	setDefaultFeilds : function(){
//        this.view.lblPwd.text = this.frmConstants.PRE_PIN_MESSAGE;
//     },

 });
