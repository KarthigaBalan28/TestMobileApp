/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"deviceId": "deviceId",
		"friendlyName": "friendlyName",
		"type": "type",
	};

	Object.freeze(mappings);

	var typings = {
		"deviceId": "string",
		"friendlyName": "string",
		"type": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"deviceId",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "HIDUserManagement",
		tableName: "UpdateDeviceName"
	};

	Object.freeze(config);

	return config;
})