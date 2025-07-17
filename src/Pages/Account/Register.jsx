import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";
const Register = () => {
    return (
        <HelmetProvider>
            <>
                <Helmet>
                    <title>Register – Travel Sheba</title>
                    <meta
                        name="description"
                        content="Learn more about Travel Sheba, our mission, and what makes us the best travel solution provider."
                    />
                </Helmet>
                <div className="container-fluid login-container">
                    <div className="col-md-6 d-flex align-items-center justify-content-center">
                        <div className="w-100 mx-430 login-area section-padding ">
                            <div className="login-card ">
                                {/* Logo */}
                                <div className="logo mb-4">
                                    <a href="index.html" className="mb-30 d-block">
                                        <img
                                            src="assets/images/travel-logo.png"
                                            alt="logo"
                                            className="changeLogo"
                                        />
                                    </a>
                                </div>
                                {/* Form */}
                                <form action="#" method="POST">
                                    <div className="contact-form mb-2">
                                        <label className="contact-label">Name </label>
                                        <input
                                            className="form-control contact-input"
                                            type="text"
                                            placeholder="Enter Your Name"
                                            autoComplete="name"
                                        />
                                    </div>
                                    <div className="contact-form mb-2">
                                        <label className="contact-label">Email </label>
                                        <input
                                            className="form-control contact-input"
                                            type="email"
                                            placeholder="Email"
                                            autoComplete="email"
                                        />
                                    </div>
                                    {/* Password */}
                                    <div className="position-relative contact-form mb-2">
                                        <label className="contact-label">Enter Password</label>
                                        <input
                                            type="password"
                                            className="form-control contact-input password-input"
                                            id="txtPasswordLogin"
                                            placeholder="Enter Password"
                                            autoComplete="new-password"
                                        />
                                        <i className="toggle-password ri-eye-line" />
                                    </div>
                                    {/* Password */}
                                    <div className="position-relative contact-form mb-2">
                                        <label className="contact-label">Confirm Password</label>
                                        <input
                                            type="password"
                                            className="form-control contact-input password-input"
                                            id="txtPasswordLogin2"
                                            placeholder="Confirm Password"
                                            autoComplete="Confirm Password"
                                        />

                                        <i className="toggle-password ri-eye-line" />
                                    </div>
                                    <a
                                        href="javascript:void(0)"
                                        className="btn-primary-fill justify-content-center w-100"
                                    >
                                        <span className="d-flex justify-content-center gap-6">
                                            <span>Register</span>
                                        </span>
                                    </a>
                                </form>
                                <div className="login-footer mb-2">
                                    <div className="create-account">
                                        <p>
                                            Already have an account?
                                            <a href="/login">
                                                <span className="text-primary">Login</span>
                                            </a>
                                        </p>
                                    </div>
                                </div>
                                <div className="sign-with">
                                    <p className="text-paragraph">Or Sign in with</p>
                                    <ul className="icon-login-section">
                                        <li className="icon-login">
                                            <a href="https://www.facebook.com/TravelShebaLimited">
                                                <img
                                                    src="assets/images/travel-img/facebook.png"
                                                    className="img-fluid"
                                                    width={30}
                                                    alt="social icon"
                                                />
                                            </a>
                                        </li>
                                        <li className="icon-login">
                                            <a href="">
                                                <img
                                                    src="assets/images/travel-img/youtube.png"
                                                    className="img-fluid"
                                                    width={30}
                                                    alt="social icon"
                                                />
                                            </a>
                                        </li>
                                        <li className="icon-login">
                                            <a href="">
                                                <img
                                                    src="assets/images/travel-img/twitter.png"
                                                    className="img-fluid"
                                                    width={30}
                                                    alt="social icon"
                                                />
                                            </a>
                                        </li>
                                        <li className="icon-login">
                                            <a href="">
                                                <img
                                                    src="assets/images/travel-img/instagram.png"
                                                    className="img-fluid"
                                                    width={30}
                                                    alt="social icon"
                                                />
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        className="col-md-6 login-image d-none d-md-block"
                        style={{
                            backgroundImage: "url(assets/images/travel-img/registration-bg.jpg)"
                        }}
                    />
                </div>

            </>
        </HelmetProvider>
    );
};
export default Register;
