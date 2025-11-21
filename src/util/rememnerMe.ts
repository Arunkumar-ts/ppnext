export const clearRememberedCredentials = (): void => {
    localStorage.removeItem('rememberedUsername');
    localStorage.removeItem('rememberMe');
};

export const getRememberedCredentials = (): { username: string; rememberMe: boolean } | null => {
    const savedUsername = localStorage.getItem('rememberedUsername');
    const savedRememberMe = localStorage.getItem('rememberMe') === 'true';

    if (savedUsername && savedRememberMe) {
        return {
            username: savedUsername,
            rememberMe: savedRememberMe,
        };
    }
    return null;
};

export const saveRememberedCredentials = (username: string, remember: boolean): void => {
    if (remember) {
        localStorage.setItem('rememberedUsername', username);
        localStorage.setItem('rememberMe', 'true');
    } else {
        clearRememberedCredentials();
    }
};
