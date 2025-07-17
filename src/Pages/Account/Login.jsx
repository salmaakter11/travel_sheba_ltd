import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";
const Login = () => {
    return (
        <HelmetProvider>
            <>
                <Helmet>
                    <title>Sign in – Travel Sheba</title>
                    <meta
                        name="description"
                        content="Learn more about Travel Sheba, our mission, and what makes us the best travel solution provider."
                    />
                </Helmet>
                <div className="container-fluid login-container">
                    <div
                        className="col-md-6 login-image d-none d-md-block"
                        style={{ backgroundImage: "url(assets/images/travel-img/login-bg.jpg)" }}
                    />
                    <div className="col-md-6 d-flex align-items-center justify-content-center">
                        <div className="w-100 mx-430 login-area section-padding ">
                            <div className="login-card ">
                                {/* Logo */}
                                <div className="logo mb-40">
                                    <a href="index.html" className="mb-30 d-block">
                                        <img
                                            src="assets/images/travel-logo.png"
                                            alt="logo"
                                            className="changeLogo"
                                        />
                                    </a>
                                </div>
                                {/* Form */}
                                <form>
                                    <div className="position-relative contact-form mb-4">
                                        <label className="contact-label">Email </label>
                                        <input
                                            className="form-control contact-input"
                                            type="text"
                                            placeholder="Enter Your Email"
                                            autoComplete="email"
                                        />
                                    </div>
                                    <div className="contact-form mb-4">
                                        <div className="position-relative ">
                                            <div className="d-flex justify-content-between aligin-items-center">
                                                <label className="contact-label">Password</label>
                                                <a href="#">
                                                    <span className="text-primary text-15">
                                                        {" "}
                                                        Forgot password?{" "}
                                                    </span>
                                                </a>
                                            </div>
                                            <input
                                                type="password"
                                                className="form-control contact-input password-input"
                                                id="txtPasswordLogin"
                                                placeholder="Enter Password"
                                                autoComplete="current-password"
                                            />
                                            <i className="toggle-password ri-eye-line" />
                                        </div>
                                    </div>
                                    <a
                                        href="javascript:void(0)"
                                        className="btn-primary-fill justify-content-center w-100"
                                    >
                                        <span className="d-flex justify-content-center gap-6">
                                            <span>Login</span>
                                        </span>
                                    </a>
                                </form>
                                <div className="login-footer">
                                    <div className="create-account">
                                        <p>
                                            Don’t have an account?
                                            <a href="/register">
                                                <span className="text-primary">Register</span>
                                            </a>
                                        </p>
                                    </div>
                                    <a
                                        href="javascript:void(0)"
                                        className="login-btn d-flex align-items-center justify-content-center gap-10"
                                    >
                                        <img
                                            src="assets/images/travel-img/google-icon.png"
                                            alt="img"
                                            className="m-0"
                                        />
                                        <span> login with Google</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </>
        </HelmetProvider>
    );
};
export default Login;
