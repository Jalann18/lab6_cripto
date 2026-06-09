#include <iostream>
#include <string>
#include <array>

#define KEY 0x42

template<size_t N>
struct Secret {
  std::array<char, N> data;

  constexpr Secret(const char* text) : data {} {
    for (size_t i = 0; i < N; ++i) data[i] = text[i] ^ KEY;
  }

  std::string reveal() const {
    std::string s;
    s.reserve(N);

    for (size_t i = 0; i < N - 1; ++i) s.push_back(data[i] ^ KEY);

    return s;
  }
};

int main(void) {
  constexpr auto flag = Secret<45>("VURQe3A0c3N3b3JkX2VuX2MwZGlnMF9mdTNudDN9Cg==");

  std::string password;

  std::cout << "Ingrese Contraseña: ";
  std::cin >> password;

  if (password == "password_super_segura") {
    std::cout << "Contraseña encontrada!" << std::endl;
    std::cout << "Flag: " << flag.reveal() << std::endl;
  } else {
    std::cout << "Contraseña incorrecta!" << std::endl;
    std::cout << "Intenta de nuevo!" << std::endl;
  }

  return 0;
}
