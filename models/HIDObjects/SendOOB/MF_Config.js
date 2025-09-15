/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"AuthenticationType": "AuthenticationType",
		"OOB_SENT": "OOB_SENT",
		"password": "password",
		"username": "username",
		"isPasswordRequired": "isPasswordRequired",
	};

	Object.freeze(mappings);

	var typings = {
		"AuthenticationType": "string",
		"OOB_SENT": "string",
		"password": "string",
		"username": "string",
		"isPasswordRequired": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"username",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "HIDObjects",
		tableName: "SendOOB"
	};

	Object.freeze(config);

	return config;
})