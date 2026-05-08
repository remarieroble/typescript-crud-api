<section id="login-section">
    <form id="login-form">
        <input type="email" id="login-email" required placeholder="Email">
        <input type="password" id="login-password" required placeholder="Password">
        <button type="submit">Login</button>
    </form>
</section>

<section id="employees-section" class="role-admin" style="display:none;">
    <h2>Employee Management</h2>
    <table class="table">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
            </tr>
        </thead>
        <tbody id="employee-table-body">
            </tbody>
    </table>
</section>