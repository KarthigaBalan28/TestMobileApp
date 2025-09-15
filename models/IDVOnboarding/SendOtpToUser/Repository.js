define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function SendOtpToUserRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	SendOtpToUserRepository.prototype = Object.create(BaseRepository.prototype);
	SendOtpToUserRepository.prototype.constructor = SendOtpToUserRepository;

	//For Operation 'sendOtp' with service id 'sendOtpToUser2466'
	SendOtpToUserRepository.prototype.sendOtp = function(params, onCompletion){
		return SendOtpToUserRepository.prototype.customVerb('sendOtp', params, onCompletion);
	};

	return SendOtpToUserRepository;
})