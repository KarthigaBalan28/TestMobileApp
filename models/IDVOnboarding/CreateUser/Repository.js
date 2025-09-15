define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function CreateUserRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	CreateUserRepository.prototype = Object.create(BaseRepository.prototype);
	CreateUserRepository.prototype.constructor = CreateUserRepository;

	//For Operation 'createUserSendOtp' with service id 'createUserSendOtp4172'
	CreateUserRepository.prototype.createUserSendOtp = function(params, onCompletion){
		return CreateUserRepository.prototype.customVerb('createUserSendOtp', params, onCompletion);
	};

	return CreateUserRepository;
})