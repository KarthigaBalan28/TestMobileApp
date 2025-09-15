define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function DeleteUserRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	DeleteUserRepository.prototype = Object.create(BaseRepository.prototype);
	DeleteUserRepository.prototype.constructor = DeleteUserRepository;

	//For Operation 'deleteUser' with service id 'deleteUserOrch6283'
	DeleteUserRepository.prototype.deleteUser = function(params, onCompletion){
		return DeleteUserRepository.prototype.customVerb('deleteUser', params, onCompletion);
	};

	return DeleteUserRepository;
})