    <template>
    <form @submit.prevent="handleSubmit" class="form">
        <!-- Name -->
        <div class="form-group">
        <label for="name">Name:</label>
        <input 
            type="text" 
            id="name" 
            v-model="name" 
            @blur="validateName" 
        />
        <span class="error" v-if="errors.name">{{ errors.name }}</span>
        </div>

        <!-- Email -->
        <div class="form-group">
        <label for="email">Email:</label>
        <input 
            type="email" 
            id="email" 
            v-model="email" 
            @blur="validateEmail" 
        />
        <span class="error" v-if="errors.email">{{ errors.email }}</span>
        </div>

        <!-- Password -->
        <div class="form-group">
        <label for="password">Password:</label>
        <input 
            type="password" 
            id="password" 
            v-model="password" 
            @blur="validatePassword" 
        />
        <span class="error" v-if="errors.password">{{ errors.password }}</span>
        </div>

        <button type="submit">Submit</button>
    </form>
    </template>

    <script setup>
    import { ref } from "vue";

    const name = ref("");
    const email = ref("");
    const password = ref("");
    const errors = ref({ name: "", email: "", password: "" });

    function validateName() {
    errors.value.name = name.value.trim() === "" ? "Name is required" : "";
    }

    function validateEmail() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
        errors.value.email = "Email is required";
    } else if (!regex.test(email.value)) {
        errors.value.email = "Invalid email format";
    } else {
        errors.value.email = "";
    }
    }

    function validatePassword() {
    if (password.value.trim() === "") {
        errors.value.password = "Password is required";
    } else if (password.value.length < 6) {
        errors.value.password = "Password must be at least 6 characters";
    } else {
        errors.value.password = "";
    }
    }

    function handleSubmit() {
    validateName();
    validateEmail();
    validatePassword();
    if (!errors.value.name && !errors.value.email && !errors.value.password) {
        alert(`✅ Form submitted:
    Name: ${name.value}
    Email: ${email.value}
    Password: ${password.value}`);
    }
    }
    </script>

    <style scoped>
    .form {
    width: 300px;
    margin: 20px auto;
    padding: 15px;
    border-radius: 8px;
    background: #f9f9f9;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .form-group {
    margin-bottom: 12px;
    display: flex;
    flex-direction: column;
    }
    label {
    font-weight: bold;
    margin-bottom: 4px;
    }
    input {
    padding: 6px;
    border: 1px solid #ccc;
    border-radius: 4px;
    }
    .error {
    color: red;
    font-size: 0.9em;
    margin-top: 4px;
    }
    button {
    width: 100%;
    padding: 8px;
    background: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    }
    button:hover {
    background: #369870;
    }
    </style>
