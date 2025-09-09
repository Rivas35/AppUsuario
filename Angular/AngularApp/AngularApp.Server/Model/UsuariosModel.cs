namespace AngularApp.Server.Model
{
    public class UsuariosModel
    {
        public int Id { get; set; }
        public string nombre { get; set; }
        public string correo { get; set; }
        public string pwd { get; set; }
    }


    public class LoginRequest
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }

    public class LoginResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; }
        public UsuarioData User { get; set; }
        public string Token { get; set; }
    }

    public class UsuarioData
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Correo { get; set; }
    }
   }