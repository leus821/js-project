export const getItemFromStorage = item => {
	return JSON.parse(localStorage.getItem(item));
};

export const setItemToStorage = (item, value) => {
	localStorage.setItem(item, JSON.stringify(value));
};
