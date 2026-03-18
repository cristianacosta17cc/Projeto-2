
<?php
// Dados do servidor remoto que configurámos antes
$host = '192.168.1.114'; 
$user = 'user'; // Altere se necessário
$pass = 'Password1!';
$dbname = 'website';

// Tenta a ligação
$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Erro na ligação: " . $conn->connect_error);
} 
echo "PHP funcional e ligado ao MySQL remoto com sucesso! $dbname";
// 4. Executar o comando para listar tabelas
$sql = "SHOW TABLES";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    echo "<b>Tabelas encontradas:</b><br><ul>";
    while($row = $result->fetch_array()) {
        // O nome da tabela está na primeira posição do array (índice 0)
        echo "<li>" . $row[0] . "</li>";
    }
    echo "</ul>";
} else {
    echo "Ligação OK, mas não existem tabelas na base de dados '$dbname'.";
}

$conn->close();
?>