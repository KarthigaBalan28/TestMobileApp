define({ 

  //Type your controller code here '
  username : "",
  init : function(){
    this.view.flxPasswordReset.onClick = this.flxPasswordReset;
    this.view.flxFundTransferMain.onClick = this.fundTransfer_onClick;
  },
  onNavigate : function(intent){
     if(intent & intent.hasOwnProperty("username")){
       this.username = intent.username;
     }
  },
  fundTransfer_onClick: function(){
    var frmAccounts = new kony.mvc.Navigation("frmTransfer");
    var username=this.username;
    var navObj = {
      "username" : username
    }
    frmAccounts.navigate(navObj);
  },
  
  flxPasswordReset : function(){
    this.view.MobileApproveSDK.btnChangePassword_onClick();
  },
  
  

});